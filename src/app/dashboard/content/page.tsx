'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Copy, Trash2, Eye, Briefcase, Camera, MessageSquare, BookOpen } from 'lucide-react';
import Badge from '@/components/ui/Badge';
import { useToast } from '@/components/ui/Toast';

const platformIcons: Record<string, React.ReactNode> = {
  linkedin: <Briefcase className="w-4 h-4" />,
  instagram: <Camera className="w-4 h-4" />,
  twitter: <MessageSquare className="w-4 h-4" />,
  blog: <BookOpen className="w-4 h-4" />,
};

const mockContent = [
  { id: '1', event: 'TechConf 2025 Annual Summit', platform: 'linkedin', date: '2025-03-15', status: 'published' as const },
  { id: '2', event: 'TechConf 2025 Annual Summit', platform: 'instagram', date: '2025-03-15', status: 'published' as const },
  { id: '3', event: 'TechConf 2025 Annual Summit', platform: 'blog', date: '2025-03-15', status: 'published' as const },
  { id: '4', event: 'TechConf 2025 Annual Summit', platform: 'twitter', date: '2025-03-15', status: 'published' as const },
  { id: '5', event: 'Spring Product Launch', platform: 'linkedin', date: '2025-03-10', status: 'generated' as const },
  { id: '6', event: 'Spring Product Launch', platform: 'instagram', date: '2025-03-10', status: 'generated' as const },
  { id: '7', event: 'Spring Product Launch', platform: 'blog', date: '2025-03-10', status: 'generated' as const },
  { id: '8', event: 'Spring Product Launch', platform: 'twitter', date: '2025-03-10', status: 'generated' as const },
  { id: '9', event: 'Team Building Workshop', platform: 'linkedin', date: '2025-03-08', status: 'generated' as const },
  { id: '10', event: 'Team Building Workshop', platform: 'instagram', date: '2025-03-08', status: 'generated' as const },
  { id: '11', event: 'Team Building Workshop', platform: 'blog', date: '2025-03-08', status: 'pending' as const },
  { id: '12', event: 'Agency Client Mixer', platform: 'linkedin', date: '2025-03-05', status: 'draft' as const },
];

export default function ContentLibraryPage() {
  const { addToast } = useToast();
  const [search, setSearch] = useState('');
  const [platformFilter, setPlatformFilter] = useState('all');

  const filtered = mockContent.filter((c) => {
    const matchesSearch = c.event.toLowerCase().includes(search.toLowerCase());
    const matchesPlatform = platformFilter === 'all' || c.platform === platformFilter;
    return matchesSearch && matchesPlatform;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-heading)' }}>Content Library</h1>
        <p className="text-sm text-text-muted mt-1">All generated content across your events</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="Search by event name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-input-bg border border-border rounded-xl text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary focus:shadow-[0_0_0_3px_rgba(108,34,230,0.3)] transition-all duration-300"
          />
        </div>
        <div className="flex gap-2">
          {['all', 'linkedin', 'instagram', 'blog', 'twitter'].map((p) => (
            <button
              key={p}
              onClick={() => setPlatformFilter(p)}
              className={`px-3 py-2 rounded-xl text-xs font-medium transition-all duration-200 capitalize ${
                platformFilter === p
                  ? 'bg-primary/15 text-primary border border-primary/25'
                  : 'bg-surface border border-border text-text-muted hover:text-text-primary'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Content table */}
      <div className="bg-surface border border-border rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left text-xs font-medium text-text-muted px-6 py-4">Event</th>
                <th className="text-left text-xs font-medium text-text-muted px-6 py-4">Platform</th>
                <th className="text-left text-xs font-medium text-text-muted px-6 py-4">Date</th>
                <th className="text-left text-xs font-medium text-text-muted px-6 py-4">Status</th>
                <th className="text-right text-xs font-medium text-text-muted px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item, i) => (
                <motion.tr
                  key={item.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.03 }}
                  className="border-b border-border/50 last:border-0 hover:bg-surface-hover transition-colors"
                >
                  <td className="px-6 py-4">
                    <span className="text-sm font-medium text-text-primary">{item.event}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-sm text-text-muted capitalize">
                      {platformIcons[item.platform]}
                      {item.platform}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-text-muted">{new Date(item.date).toLocaleDateString()}</span>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant={item.status}>{item.status}</Badge>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-1">
                      <button className="p-1.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-hover transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => { addToast('Content copied!', 'success'); }}
                        className="p-1.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-hover transition-colors"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => { addToast('Content deleted', 'info'); }}
                        className="p-1.5 rounded-lg text-text-muted hover:text-red-400 hover:bg-red-500/10 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
