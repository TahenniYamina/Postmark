import { NextRequest, NextResponse } from 'next/server';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const body = await request.json();

    // Send to n8n image webhook
    const imgBaseUrl = process.env.NEXT_PUBLIC_N8N_IMAGE_WEBHOOK_URL || 'https://aurateam.app.n8n.cloud/webhook/gcvghg1';
    
    // Build query parameters
    const searchParams = new URLSearchParams({
      message: `Event: ${body.eventData?.name}. Task: Generate a DALL-E image.`,
      brandKit: JSON.stringify(body.brandKit),
      ...body.eventData
    } as any);

    const imageResponse = await fetch(`${imgBaseUrl}?${searchParams.toString()}`, { method: 'GET' });

    if (!imageResponse.ok) {
       // If n8n returns an error, we return null so the frontend can handle it gracefully
       return NextResponse.json({ image: null, error: 'n8n image webhook failed' });
    }

    // Check if it's an image or JSON
    const contentType = imageResponse.headers.get('content-type') || '';
    
    if (contentType.includes('application/json')) {
      const json = await imageResponse.json();
      // If n8n accidentally sends back JSON with an "image" field (url or base64)
      return NextResponse.json({ image: json.image || null });
    }

    // Otherwise treat as binary
    const buffer = await imageResponse.arrayBuffer();
    const base64 = Buffer.from(buffer).toString('base64');
    const mimeType = contentType || 'image/png';
    
    return NextResponse.json({ 
      image: `data:${mimeType};base64,${base64}` 
    });
  } catch (error: any) {
    return NextResponse.json({ image: null, error: error.message }, { status: 500 });
  }
}
