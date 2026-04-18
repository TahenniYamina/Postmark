-- Postmark Database Schema
-- Run this in Supabase SQL Editor or automate via n8n HTTP Request node

-- Organizations
CREATE TABLE IF NOT EXISTS organizations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  owner_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  logo_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Brand Kits
CREATE TABLE IF NOT EXISTS brand_kits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  primary_color TEXT DEFAULT '#6C22E6',
  secondary_color TEXT DEFAULT '#1A1AFF',
  accent_color TEXT DEFAULT '#8B5CF6',
  font_heading TEXT DEFAULT 'Inter',
  font_body TEXT DEFAULT 'Inter',
  frame_style TEXT DEFAULT 'none',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Events
CREATE TABLE IF NOT EXISTS events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  date DATE,
  location TEXT,
  event_type TEXT DEFAULT 'Other',
  notes TEXT,
  status TEXT DEFAULT 'draft',
  brand_kit_id UUID REFERENCES brand_kits(id) ON DELETE SET NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Event Photos
CREATE TABLE IF NOT EXISTS event_photos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id UUID REFERENCES events(id) ON DELETE CASCADE,
  url TEXT NOT NULL,
  framed_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Generated Content
CREATE TABLE IF NOT EXISTS generated_content (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  event_id UUID REFERENCES events(id) ON DELETE CASCADE,
  platform TEXT NOT NULL, -- 'linkedin', 'instagram', 'blog', 'twitter'
  content TEXT,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Row Level Security Policies
ALTER TABLE organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE brand_kits ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE event_photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE generated_content ENABLE ROW LEVEL SECURITY;

-- Organizations policies
CREATE POLICY "Users can view own organizations" ON organizations
  FOR SELECT USING (owner_id = auth.uid());
CREATE POLICY "Users can insert own organizations" ON organizations
  FOR INSERT WITH CHECK (owner_id = auth.uid());
CREATE POLICY "Users can update own organizations" ON organizations
  FOR UPDATE USING (owner_id = auth.uid());

-- Brand kits policies (via org ownership)
CREATE POLICY "Users can view own brand kits" ON brand_kits
  FOR SELECT USING (org_id IN (SELECT id FROM organizations WHERE owner_id = auth.uid()));
CREATE POLICY "Users can insert own brand kits" ON brand_kits
  FOR INSERT WITH CHECK (org_id IN (SELECT id FROM organizations WHERE owner_id = auth.uid()));
CREATE POLICY "Users can update own brand kits" ON brand_kits
  FOR UPDATE USING (org_id IN (SELECT id FROM organizations WHERE owner_id = auth.uid()));
CREATE POLICY "Users can delete own brand kits" ON brand_kits
  FOR DELETE USING (org_id IN (SELECT id FROM organizations WHERE owner_id = auth.uid()));

-- Events policies
CREATE POLICY "Users can view own events" ON events
  FOR SELECT USING (org_id IN (SELECT id FROM organizations WHERE owner_id = auth.uid()));
CREATE POLICY "Users can insert own events" ON events
  FOR INSERT WITH CHECK (org_id IN (SELECT id FROM organizations WHERE owner_id = auth.uid()));
CREATE POLICY "Users can update own events" ON events
  FOR UPDATE USING (org_id IN (SELECT id FROM organizations WHERE owner_id = auth.uid()));
CREATE POLICY "Users can delete own events" ON events
  FOR DELETE USING (org_id IN (SELECT id FROM organizations WHERE owner_id = auth.uid()));

-- Event photos policies
CREATE POLICY "Users can view own event photos" ON event_photos
  FOR SELECT USING (event_id IN (
    SELECT e.id FROM events e JOIN organizations o ON e.org_id = o.id WHERE o.owner_id = auth.uid()
  ));
CREATE POLICY "Users can insert own event photos" ON event_photos
  FOR INSERT WITH CHECK (event_id IN (
    SELECT e.id FROM events e JOIN organizations o ON e.org_id = o.id WHERE o.owner_id = auth.uid()
  ));
CREATE POLICY "Users can delete own event photos" ON event_photos
  FOR DELETE USING (event_id IN (
    SELECT e.id FROM events e JOIN organizations o ON e.org_id = o.id WHERE o.owner_id = auth.uid()
  ));

-- Generated content policies
CREATE POLICY "Users can view own generated content" ON generated_content
  FOR SELECT USING (event_id IN (
    SELECT e.id FROM events e JOIN organizations o ON e.org_id = o.id WHERE o.owner_id = auth.uid()
  ));
CREATE POLICY "Users can insert own generated content" ON generated_content
  FOR INSERT WITH CHECK (event_id IN (
    SELECT e.id FROM events e JOIN organizations o ON e.org_id = o.id WHERE o.owner_id = auth.uid()
  ));
CREATE POLICY "Users can update own generated content" ON generated_content
  FOR UPDATE USING (event_id IN (
    SELECT e.id FROM events e JOIN organizations o ON e.org_id = o.id WHERE o.owner_id = auth.uid()
  ));
CREATE POLICY "Users can delete own generated content" ON generated_content
  FOR DELETE USING (event_id IN (
    SELECT e.id FROM events e JOIN organizations o ON e.org_id = o.id WHERE o.owner_id = auth.uid()
  ));

-- Storage bucket for event photos
-- Run this via Supabase dashboard or API:
-- INSERT INTO storage.buckets (id, name, public) VALUES ('event-photos', 'event-photos', true);

-- Storage policy for event photos bucket
-- CREATE POLICY "Authenticated users can upload photos" ON storage.objects
--   FOR INSERT WITH CHECK (bucket_id = 'event-photos' AND auth.role() = 'authenticated');
-- CREATE POLICY "Public read access for photos" ON storage.objects
--   FOR SELECT USING (bucket_id = 'event-photos');

-- Function to auto-create organization on user signup (for n8n automation)
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.organizations (name, owner_id)
  VALUES (COALESCE(NEW.raw_user_meta_data->>'company_name', 'My Organization'), NEW.id);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to auto-create org on signup
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
