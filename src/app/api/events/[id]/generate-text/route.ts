import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const supabase = await createClient();

    // Send to n8n webhook (Server-side avoids CORS)
    const baseUrl = process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL || 'https://aurateam.app.n8n.cloud/webhook/gcvghg';
    
    // Build query parameters
    const searchParams = new URLSearchParams({
      message: `Event: ${body.eventData?.name}. Task: Generate LinkedIn, Instagram, and Blog text in JSON.`,
      brandKit: JSON.stringify(body.brandKit),
      ...body.eventData
    } as any);

    const webhookResponse = await fetch(`${baseUrl}?${searchParams.toString()}`, { method: 'GET' });

    if (!webhookResponse.ok) {
      return NextResponse.json({ error: 'n8n text webhook failed' }, { status: 500 });
    }

    const result = await webhookResponse.json();
    
    // Optional: Save to DB if tables exist
    try {
      await supabase.from('generated_content').insert([
        { event_id: id, platform: 'linkedin', content: result.linkedin, status: 'generated' },
        { event_id: id, platform: 'instagram', content: result.instagram, status: 'generated' },
        { event_id: id, platform: 'blog', content: result.blog, status: 'generated' }
      ]);
    } catch {}

    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
