'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Plus, Search, Filter, Calendar, MapPin, Loader2 } from 'lucide-react';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Card from '@/components/ui/Card';

export default function EventsPage() {
  const [search, setSearch] = useState('');
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchEvents() {
      try {
        const res = await fetch('/api/events');
        if (res.ok) {
          const data = await res.json();
          setEvents(data.events || []);
        }
      } catch (error) {
        console.error('Failed to fetch events:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchEvents();
  }, []);

  const filtered = events.filter((e) =>
    e.name?.toLowerCase().includes(search.toLowerCase())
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
      {loading ? (
        <div className="flex items-center justify-center p-12">
          <Loader2 className="w-8 h-8 text-primary animate-spin" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center p-12 bg-surface border border-border rounded-xl">
          <p className="text-text-muted">No events found.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((event, i) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
            >
              <Link href={`/dashboard/events/${event.id}`}>
                <Card className="hover:border-primary/20 transition-all duration-300 cursor-pointer h-full flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                    <Badge variant={event.status}>{event.status}</Badge>
                    <span className="text-xs text-text-dim font-mono">{event.event_type}</span>
                  </div>
                  <h3 className="text-base font-semibold mb-3 line-clamp-2">{event.name}</h3>
                  <div className="space-y-2 flex-grow">
                    <div className="flex items-center gap-2 text-sm text-text-muted">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{event.date ? new Date(event.date).toLocaleDateString() : 'Date TBD'}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-text-muted">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{event.location || 'Location TBD'}</span>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-border mt-auto">
                    <span className="text-xs text-text-muted">
                      Created {new Date(event.created_at).toLocaleDateString()}
                    </span>
                  </div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
