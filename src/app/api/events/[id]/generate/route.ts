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

    // Get event details (Defensive fallback in case table doesn't exist yet)
    let event: any = { 
      id, 
      name: body.eventData?.name || 'Sample Event', 
      date: body.eventData?.date || '', 
      location: body.eventData?.location || '', 
      event_type: body.eventData?.eventType || 'Conference', 
      notes: body.eventData?.notes || '' 
    };
    try {
      const { data: dbEvent, error: eventError } = await supabase
        .from('events')
        .select('*, event_photos(*)')
        .eq('id', id)
        .single();
      if (!eventError && dbEvent) event = dbEvent;
    } catch (e) {
      console.warn('Database table missing or survey failed:', e);
    }

    // Get org details
    let orgId = '';
    try {
      const { data: org } = await supabase
        .from('organizations')
        .select('id')
        .eq('owner_id', user.id)
        .single();
      if (org) orgId = org.id;
    } catch (e) {}

    // Build n8n webhook payload (Synthesized for the AI Agent node)
    const payload = {
      message: `Project: Postmark AI Content Generation
Event: ${event.name}
Date: ${event.date || 'To be decided'}
Location: ${event.location || 'Online'}
Type: ${event.event_type || 'General'}
User Notes: ${event.notes || 'No specific notes'}
Brand Identity: ${body.brandKit.primaryColor} / ${body.brandKit.secondaryColor} / ${body.brandKit.accentColor}
Frame: ${body.brandKit.frameStyle}

Task: Generate a LinkedIn post, Instagram story text, and a blog summary in JSON format. Also provide a specific prompt for the DALL-E image generator that incorporates the brand colors and event theme.`,
      eventId: event.id,
      orgId: orgId,
      eventName: event.name,
      eventDate: event.date,
      location: event.location,
      eventType: event.event_type || 'Conference',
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

    // Update event status (Optional)
    try {
      await supabase
        .from('events')
        .update({ status: 'generating' })
        .eq('id', id);
    } catch (e) {}

    // Send to n8n webhook (Single unified request)
    const baseUrl = process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL || 'https://aurateam.app.n8n.cloud/webhook/gcvghg';
    
    // Build query parameters
    const searchParams = new URLSearchParams({
      ...payload,
      brandKit: JSON.stringify(payload.brandKit),
      photos: JSON.stringify(payload.photos),
    } as any);

    const webhookUrl = `${baseUrl}?${searchParams.toString()}`;

    // Execute single fetch to n8n
    const webhookResponse = await fetch(webhookUrl, { method: 'GET' });
    
    if (!webhookResponse.ok) {
      throw new Error(`n8n webhook failed with status: ${webhookResponse.status}`);
    }

    let finalResult: any = { linkedin: '', instagram: '', blog: '', twitter: '', image: null };
    
    try {
      const rawResult = await webhookResponse.json();
      
      // n8n 'allItemData' returns an array of items [ { ... } ]
      const resultObj = Array.isArray(rawResult) ? rawResult[0] : rawResult;

      if (resultObj) {
        Object.assign(finalResult, resultObj);

        // Save generated content to database for each platform
        const platforms = ['linkedin', 'instagram', 'blog', 'twitter'];
        for (const platform of platforms) {
          if (finalResult[platform]) {
            await supabase.from('generated_content').insert({
              event_id: id,
              platform,
              content: finalResult[platform],
              status: 'generated',
            });
          }
        }
      }
    } catch (err) {
      console.error('Text webhook parse error:', err);
    }

    // Update event status to generated (Optional)
    try {
      await supabase.from('events').update({ status: 'generated' }).eq('id', id);
    } catch (e) {}

    return NextResponse.json({
      success: true,
      data: finalResult
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
