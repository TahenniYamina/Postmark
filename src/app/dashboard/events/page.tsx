'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Plus, Search, Filter, Calendar, MapPin } from 'lucide-react';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Card from '@/components/ui/Card';

const mockEvents = [
  { id: '1', name: 'TechConf 2025 Annual Summit', date: '2025-03-15', location: 'San Francisco, CA', status: 'published' as const, type: 'Conference', photos: 24 },
  { id: '2', name: 'Spring Product Launch', date: '2025-03-10', location: 'New York, NY', status: 'generated' as const, type: 'Product Launch', photos: 18 },
  { id: '3', name: 'Team Building Workshop', date: '2025-03-08', location: 'Austin, TX', status: 'generated' as const, type: 'Workshop', photos: 12 },
  { id: '4', name: 'Agency Client Mixer', date: '2025-03-05', location: 'Los Angeles, CA', status: 'draft' as const, type: 'Corporate Party', photos: 0 },
  { id: '5', name: 'Product Design Meetup', date: '2025-03-01', location: 'Chicago, IL', status: 'published' as const, type: 'Workshop', photos: 32 },
  { id: '6', name: 'Winter Gala 2025', date: '2025-02-20', location: 'Miami, FL', status: 'published' as const, type: 'Corporate Party', photos: 45 },
];

export default function EventsPage() {
  const [search, setSearch] = useState('');

  const filtered = mockEvents.filter((e) =>
    e.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-heading)' }}>Events</h1>
          <p className="text-sm text-text-muted mt-1">Manage all your events and generated content</p>
        </div>
        <Link href="/dashboard/events/new">
          <Button variant="primary" icon={<Plus className="w-4 h-4" />}>New event</Button>
        </Link>
      </div>

      {/* Search & Filter */}
      <div className="flex gap-3">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="Search events..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-input-bg border border-border rounded-xl text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary focus:shadow-[0_0_0_3px_rgba(108,34,230,0.3)] transition-all duration-300"
          />
        </div>
        <Button variant="secondary" icon={<Filter className="w-4 h-4" />}>Filter</Button>
      </div>

      {/* Events grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((event, i) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
          >
            <Link href={`/dashboard/events/${event.id}`}>
              <Card className="hover:border-primary/20 transition-all duration-300 cursor-pointer h-full">
                <div className="flex items-start justify-between mb-4">
                  <Badge variant={event.status}>{event.status}</Badge>
                  <span className="text-xs text-text-dim font-mono">{event.type}</span>
                </div>
                <h3 className="text-base font-semibold mb-3 line-clamp-2">{event.name}</h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-text-muted">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{new Date(event.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-text-muted">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{event.location}</span>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-border">
                  <span className="text-xs text-text-muted">{event.photos} photos uploaded</span>
                </div>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
