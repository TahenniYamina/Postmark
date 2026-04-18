import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const formData = await request.formData();
    const file = formData.get('file') as File;
    const eventId = formData.get('eventId') as string;

    if (!file) return NextResponse.json({ error: 'No file provided' }, { status: 400 });

    // Upload to Supabase Storage
    const fileExt = file.name.split('.').pop();
    const fileName = `${eventId}/${Date.now()}.${fileExt}`;

    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('event-photos')
      .upload(fileName, file, {
        contentType: file.type,
        upsert: false,
      });

    if (uploadError) throw uploadError;

    // Get public URL
    const { data: { publicUrl } } = supabase.storage
      .from('event-photos')
      .getPublicUrl(uploadData.path);

    // Save to event_photos table
    const { data: photo, error: dbError } = await supabase
      .from('event_photos')
      .insert({
        event_id: eventId,
        url: publicUrl,
      })
      .select()
      .single();

    if (dbError) throw dbError;

    return NextResponse.json({ photo, url: publicUrl }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
