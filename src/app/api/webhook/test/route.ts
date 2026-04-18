import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const webhookUrl = body.url;

    if (!webhookUrl) {
      return NextResponse.json({ error: 'No webhook URL provided' }, { status: 400 });
    }

    const testPayload = {
      test: true,
      timestamp: new Date().toISOString(),
      source: 'postmark',
      message: 'This is a test webhook from Postmark',
    };

    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(testPayload),
    });

    if (response.ok) {
      return NextResponse.json({
        success: true,
        status: response.status,
        message: 'Webhook is reachable',
      });
    } else {
      return NextResponse.json({
        success: false,
        status: response.status,
        message: `Webhook returned status ${response.status}`,
      });
    }
  } catch (error: any) {
    return NextResponse.json({
      success: false,
      message: error.message || 'Could not reach webhook',
    }, { status: 500 });
  }
}
