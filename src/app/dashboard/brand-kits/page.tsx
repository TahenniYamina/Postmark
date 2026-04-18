'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Palette, Edit2, Trash2, Image as X } from 'lucide-react';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import { Select } from '@/components/ui/Input';
import { useToast } from '@/components/ui/Toast';
import { FONT_PAIRS, FRAME_STYLES } from '@/types/database';

const mockKits = [
  {
    id: '1',
    name: 'Corporate Blue',
    primary_color: '#1A1AFF',
    secondary_color: '#6C22E6',
    accent_color: '#22C55E',
    font_heading: 'Inter',
    font_body: 'Inter',
    frame_style: 'minimal',
  },
  {
    id: '2',
    name: 'Neon Violet',
    primary_color: '#6C22E6',
    secondary_color: '#1A1AFF',
    accent_color: '#8B5CF6',
    font_heading: 'Space Grotesk',
    font_body: 'Inter',
    frame_style: 'neon',
  },
  {
    id: '3',
    name: 'Warm Minimal',
    primary_color: '#E6A622',
    secondary_color: '#E66C22',
    accent_color: '#22E6A6',
    font_heading: 'Playfair Display',
    font_body: 'Inter',
    frame_style: 'polaroid',
  },
];

export default function BrandKitsPage() {
  const { addToast } = useToast();
  const [kits, setKits] = useState(mockKits);
  const [showPanel, setShowPanel] = useState(false);
  const [editingKit, setEditingKit] = useState<typeof mockKits[0] | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    primary_color: '#6C22E6',
    secondary_color: '#1A1AFF',
    accent_color: '#8B5CF6',
    fontPairIndex: 0,
    frame_style: 'none',
  });

  const openNew = () => {
    setEditingKit(null);
    setFormData({
      name: '',
      primary_color: '#6C22E6',
      secondary_color: '#1A1AFF',
      accent_color: '#8B5CF6',
      fontPairIndex: 0,
      frame_style: 'none',
    });
    setShowPanel(true);
  };

  const openEdit = (kit: typeof mockKits[0]) => {
    setEditingKit(kit);
    const fpIndex = FONT_PAIRS.findIndex((fp) => fp.heading === kit.font_heading);
    setFormData({
      name: kit.name,
      primary_color: kit.primary_color,
      secondary_color: kit.secondary_color,
      accent_color: kit.accent_color,
      fontPairIndex: fpIndex >= 0 ? fpIndex : 0,
      frame_style: kit.frame_style,
    });
    setShowPanel(true);
  };

  const handleSave = () => {
    const fp = FONT_PAIRS[formData.fontPairIndex];
    if (editingKit) {
      setKits((prev) =>
        prev.map((k) =>
          k.id === editingKit.id
            ? { ...k, ...formData, font_heading: fp.heading, font_body: fp.body }
            : k
        )
      );
      addToast('Brand kit updated!', 'success');
    } else {
      setKits((prev) => [
        ...prev,
        {
          id: String(Date.now()),
          name: formData.name || 'Untitled Kit',
          primary_color: formData.primary_color,
          secondary_color: formData.secondary_color,
          accent_color: formData.accent_color,
          font_heading: fp.heading,
          font_body: fp.body,
          frame_style: formData.frame_style,
        },
      ]);
      addToast('Brand kit created!', 'success');
    }
    setShowPanel(false);
  };

  const handleDelete = (id: string) => {
    setKits((prev) => prev.filter((k) => k.id !== id));
    addToast('Brand kit deleted', 'info');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-heading)' }}>Brand Kits</h1>
          <p className="text-sm text-text-muted mt-1">Manage your brand identities for event content</p>
        </div>
        <Button variant="primary" icon={<Plus className="w-4 h-4" />} onClick={openNew}>
          New brand kit
        </Button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {kits.map((kit, i) => (
          <motion.div
            key={kit.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
          >
            <Card className="space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <Palette className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-base font-semibold">{kit.name}</h3>
                </div>
                <div className="flex gap-1">
                  <button onClick={() => openEdit(kit)} className="p-1.5 rounded-lg text-text-muted hover:text-text-primary hover:bg-surface-hover transition-colors">
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button onClick={() => handleDelete(kit.id)} className="p-1.5 rounded-lg text-text-muted hover:text-red-400 hover:bg-red-500/10 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
              {/* Color swatches */}
              <div className="flex gap-2">
                <div className="h-8 flex-1 rounded-lg" style={{ background: kit.primary_color }} />
                <div className="h-8 flex-1 rounded-lg" style={{ background: kit.secondary_color }} />
                <div className="h-8 flex-1 rounded-lg" style={{ background: kit.accent_color }} />
              </div>
              {/* Info */}
              <div className="space-y-1 text-sm text-text-muted">
                <p>Fonts: {kit.font_heading} / {kit.font_body}</p>
                <p>Frame: {FRAME_STYLES.find((f) => f.value === kit.frame_style)?.label || 'None'}</p>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Slide-over panel */}
      <AnimatePresence>
        {showPanel && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40"
              onClick={() => setShowPanel(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-lg bg-surface border-l border-border z-50 overflow-y-auto"
            >
              <div className="p-6 space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold" style={{ fontFamily: 'var(--font-heading)' }}>
                    {editingKit ? 'Edit Brand Kit' : 'New Brand Kit'}
                  </h2>
                  <button onClick={() => setShowPanel(false)} className="p-2 rounded-lg hover:bg-surface-hover transition-colors">
                    <X className="w-5 h-5 text-text-muted" />
                  </button>
                </div>

                <Input
                  label="Kit name"
                  placeholder="e.g. Corporate Blue"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />

                <div>
                  <label className="text-sm font-medium text-text-primary mb-3 block">Colors</label>
                  <div className="grid grid-cols-3 gap-4">
                    {(['primary_color', 'secondary_color', 'accent_color'] as const).map((key) => (
                      <div key={key} className="space-y-2">
                        <label className="text-xs text-text-muted capitalize">{key.replace('_', ' ').replace('color', '')}</label>
                        <div className="flex items-center gap-2">
                          <input
                            type="color"
                            value={formData[key]}
                            onChange={(e) => setFormData({ ...formData, [key]: e.target.value })}
                            className="w-8 h-8 rounded border border-border cursor-pointer bg-transparent"
                          />
                          <span className="text-xs font-mono text-text-dim">{formData[key]}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-2 mt-3">
                    <div className="h-6 flex-1 rounded" style={{ background: formData.primary_color }} />
                    <div className="h-6 flex-1 rounded" style={{ background: formData.secondary_color }} />
                    <div className="h-6 flex-1 rounded" style={{ background: formData.accent_color }} />
                  </div>
                </div>

                <Select
                  label="Font pair"
                  value={String(formData.fontPairIndex)}
                  onChange={(e) => setFormData({ ...formData, fontPairIndex: parseInt(e.target.value) })}
                  options={FONT_PAIRS.map((fp, i) => ({ value: String(i), label: fp.label }))}
                />

                <div>
                  <label className="text-sm font-medium text-text-primary mb-3 block">Frame style</label>
                  <div className="grid grid-cols-2 gap-2">
                    {FRAME_STYLES.map((frame) => (
                      <button
                        key={frame.value}
                        onClick={() => setFormData({ ...formData, frame_style: frame.value })}
                        className={`p-3 rounded-xl border text-left text-sm transition-all ${
                          formData.frame_style === frame.value
                            ? 'border-primary bg-primary/5'
                            : 'border-border hover:border-border-hover'
                        }`}
                      >
                        <p className="font-medium text-xs">{frame.label}</p>
                        <p className="text-xs text-text-dim mt-0.5">{frame.description}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3 pt-4 border-t border-border">
                  <Button variant="ghost" className="flex-1" onClick={() => setShowPanel(false)}>Cancel</Button>
                  <Button variant="primary" className="flex-1" onClick={handleSave}>
                    {editingKit ? 'Save changes' : 'Create kit'}
                  </Button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
