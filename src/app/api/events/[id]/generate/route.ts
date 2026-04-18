import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const body = await request.json();

    // Get event details
    const { data: event, error: eventError } = await supabase
      .from('events')
      .select('*, event_photos(*)')
      .eq('id', id)
      .single();

    if (eventError) throw eventError;

    // Get org details
    const { data: org } = await supabase
      .from('organizations')
      .select('id')
      .eq('owner_id', user.id)
      .single();

    // Build n8n webhook payload
    const payload = {
      eventId: event.id,
      orgId: org?.id || '',
      eventName: event.name,
      eventDate: event.date,
      location: event.location,
      eventType: event.event_type,
      notes: event.notes,
      photos: event.event_photos?.map((p: any) => p.url) || [],
      brandKit: body.brandKit || {
        primaryColor: '#6C22E6',
        secondaryColor: '#1A1AFF',
        accentColor: '#8B5CF6',
        fontHeading: 'Inter',
        fontBody: 'Inter',
        frameStyle: 'none',
      },
    };

    // Update event status
    await supabase
      .from('events')
      .update({ status: 'generating' })
      .eq('id', id);

    // Send to n8n webhook
    const webhookUrl = body.webhookUrl || process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL || 'https://aurateam.app.n8n.cloud/webhook/gcvghg';

    const webhookResponse = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    // If webhook returns content, save it
    if (webhookResponse.ok) {
      try {
        const result = await webhookResponse.json();

        // Save generated content for each platform
        const platforms = ['linkedin', 'instagram', 'blog', 'twitter'];
        for (const platform of platforms) {
          if (result[platform]) {
            await supabase.from('generated_content').insert({
              event_id: id,
              platform,
              content: result[platform],
              status: 'generated',
            });
          }
        }

        // Update event status
        await supabase
          .from('events')
          .update({ status: 'generated' })
          .eq('id', id);
      } catch {
        // Webhook might not return JSON directly (async processing in n8n)
        // Create pending content entries
        const platforms = ['linkedin', 'instagram', 'blog', 'twitter'];
        for (const platform of platforms) {
          await supabase.from('generated_content').insert({
            event_id: id,
            platform,
            content: null,
            status: 'pending',
          });
        }
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Generation triggered',
      payload,
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
