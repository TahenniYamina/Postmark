export interface Organization {
  id: string;
  name: string;
  owner_id: string;
  logo_url: string | null;
  created_at: string;
}

export interface BrandKit {
  id: string;
  org_id: string;
  name: string;
  primary_color: string;
  secondary_color: string;
  accent_color: string;
  font_heading: string;
  font_body: string;
  frame_style: string;
  created_at: string;
}

export interface Event {
  id: string;
  org_id: string;
  name: string;
  date: string | null;
  location: string | null;
  event_type: string;
  notes: string | null;
  status: 'draft' | 'generating' | 'generated' | 'published';
  brand_kit_id: string | null;
  created_at: string;
}

export interface EventPhoto {
  id: string;
  event_id: string;
  url: string;
  framed_url: string | null;
  created_at: string;
}

export interface GeneratedContent {
  id: string;
  event_id: string;
  platform: 'linkedin' | 'instagram' | 'blog' | 'twitter';
  content: string | null;
  status: 'pending' | 'generating' | 'generated' | 'published';
  created_at: string;
}

export interface UserProfile {
  id: string;
  email: string;
  full_name?: string;
  company_name?: string;
  avatar_url?: string;
}

export type FrameStyle = 'none' | 'minimal' | 'rounded' | 'polaroid' | 'branded' | 'neon';

export interface FontPair {
  heading: string;
  body: string;
  label: string;
}

export const FONT_PAIRS: FontPair[] = [
  { heading: 'Inter', body: 'Inter', label: 'Inter / Inter' },
  { heading: 'Playfair Display', body: 'Inter', label: 'Playfair / Inter' },
  { heading: 'Montserrat', body: 'Open Sans', label: 'Montserrat / Open Sans' },
  { heading: 'Raleway', body: 'Lato', label: 'Raleway / Lato' },
  { heading: 'Poppins', body: 'Nunito', label: 'Poppins / Nunito' },
  { heading: 'Space Grotesk', body: 'Inter', label: 'Space Grotesk / Inter' },
  { heading: 'Cormorant Garamond', body: 'Jost', label: 'Cormorant / Jost' },
  { heading: 'Bebas Neue', body: 'Inter', label: 'Bebas Neue / Inter' },
];

export const FRAME_STYLES: { value: FrameStyle; label: string; description: string }[] = [
  { value: 'none', label: 'None', description: 'Clean, no frame' },
  { value: 'minimal', label: 'Minimal Border', description: 'Thin colored line border' },
  { value: 'rounded', label: 'Rounded Card', description: 'Soft radius + drop shadow' },
  { value: 'polaroid', label: 'Polaroid', description: 'White bottom bar with event name' },
  { value: 'branded', label: 'Branded Overlay', description: 'Color band at bottom with logo area' },
  { value: 'neon', label: 'Neon Glow', description: 'Colored glow border matching primary' },
];

export const EVENT_TYPES = [
  'Conference',
  'Corporate Party',
  'Wedding',
  'Festival',
  'Product Launch',
  'Workshop',
  'Other',
] as const;

export type EventType = typeof EVENT_TYPES[number];
