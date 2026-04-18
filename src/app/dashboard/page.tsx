'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Calendar, FileText, Image, TrendingUp, Plus, ArrowRight } from 'lucide-react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';

const metrics = [
  { label: 'Total Events', value: '24', icon: Calendar, change: '+3 this month', color: 'text-primary' },
  { label: 'Content Generated', value: '96', icon: FileText, change: '+12 this week', color: 'text-secondary' },
  { label: 'Photos Uploaded', value: '342', icon: Image, change: '14 new today', color: 'text-green-400' },
  { label: 'This Month', value: '8', icon: TrendingUp, change: '67% of quota', color: 'text-yellow-400' },
];

const recentEvents = [
  { id: '1', name: 'TechConf 2025 Annual Summit', date: '2025-03-15', status: 'published' as const, content: 4 },
  { id: '2', name: 'Spring Product Launch', date: '2025-03-10', status: 'generated' as const, content: 4 },
  { id: '3', name: 'Team Building Workshop', date: '2025-03-08', status: 'generated' as const, content: 3 },
  { id: '4', name: 'Agency Client Mixer', date: '2025-03-05', status: 'draft' as const, content: 0 },
  { id: '5', name: 'Product Design Meetup', date: '2025-03-01', status: 'published' as const, content: 4 },
];

export default function DashboardHome() {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-heading)' }}>
            {greeting}, Demo User 👋
          </h1>
          <p className="text-sm text-text-muted mt-1">{today}</p>
        </div>
        <Link href="/dashboard/events/new">
          <Button variant="primary" icon={<Plus className="w-4 h-4" />}>
            New event
          </Button>
        </Link>
      </div>

      {/* Metric cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m, i) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.1 }}
          >
            <Card className="relative overflow-hidden">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-text-muted mb-1">{m.label}</p>
                  <p className="text-3xl font-bold">{m.value}</p>
                  <p className={`text-xs mt-2 ${m.color}`}>{m.change}</p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <m.icon className={`w-5 h-5 ${m.color}`} />
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Recent events */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold" style={{ fontFamily: 'var(--font-heading)' }}>Recent Events</h2>
          <Link href="/dashboard/events" className="text-sm text-primary hover:underline flex items-center gap-1">
            View all <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
        <div className="bg-surface border border-border rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left text-xs font-medium text-text-muted px-6 py-4">Event</th>
                  <th className="text-left text-xs font-medium text-text-muted px-6 py-4">Date</th>
                  <th className="text-left text-xs font-medium text-text-muted px-6 py-4">Status</th>
                  <th className="text-left text-xs font-medium text-text-muted px-6 py-4">Content</th>
                  <th className="text-right text-xs font-medium text-text-muted px-6 py-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {recentEvents.map((event) => (
                  <tr key={event.id} className="border-b border-border/50 last:border-0 hover:bg-surface-hover transition-colors">
                    <td className="px-6 py-4">
                      <span className="text-sm font-medium text-text-primary">{event.name}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-text-muted">{new Date(event.date).toLocaleDateString()}</span>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant={event.status}>{event.status}</Badge>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-text-muted">{event.content} pieces</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link href={`/dashboard/events/${event.id}`}>
                        <Button variant="ghost" size="sm">View</Button>
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
