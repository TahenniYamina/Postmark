import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function GET() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    // Get user's org
    let { data: org } = await supabase
      .from('organizations')
      .select('id')
      .eq('owner_id', user.id)
      .single();

    if (!org) {
      const { data: newOrg } = await supabase
        .from('organizations')
        .insert({ owner_id: user.id, name: 'My Organization' })
        .select('id')
        .single();
      org = newOrg;
    }

    if (!org) return NextResponse.json({ events: [] });

    const { data: events, error } = await supabase
      .from('events')
      .select('*')
      .eq('org_id', org.id)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return NextResponse.json({ events: events || [] });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const body = await request.json();

    // Get user's org
    let { data: org } = await supabase
      .from('organizations')
      .select('id')
      .eq('owner_id', user.id)
      .single();

    if (!org) {
      const { data: newOrg, error: orgError } = await supabase
        .from('organizations')
        .insert({ owner_id: user.id, name: 'My Organization' })
        .select('id')
        .single();
      if (orgError) throw orgError;
      org = newOrg;
    }

    if (!org) return NextResponse.json({ error: 'No organization found' }, { status: 400 });

    const { data: event, error } = await supabase
      .from('events')
      .insert({
        org_id: org.id,
        name: body.name,
        date: body.date || null,
        location: body.location || null,
        event_type: body.eventType || 'Other',
        notes: body.notes || null,
        status: 'draft',
      })
      .select()
      .single();

    if (error) throw error;
    return NextResponse.json({ event }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
