'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Play, ArrowRight, Sparkles } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full opacity-30 blur-[120px] animate-blob"
          style={{ background: 'rgba(108, 34, 230, 0.35)' }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full opacity-25 blur-[120px] animate-blob"
          style={{ background: 'rgba(26, 26, 255, 0.25)', animationDelay: '3s' }}
        />
        <div
          className="absolute top-1/2 right-1/3 w-[300px] h-[300px] rounded-full opacity-20 blur-[100px] animate-blob"
          style={{ background: 'rgba(108, 34, 230, 0.2)', animationDelay: '5s' }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 text-center">
        {/* Eyebrow badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8"
          style={{ boxShadow: '0 0 20px rgba(108, 34, 230, 0.15)' }}
        >
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-primary">AI-Powered Event Content</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-[56px] font-bold leading-[1.1] tracking-tight mb-6 max-w-4xl mx-auto"
          style={{ fontFamily: 'var(--font-heading)' }}
        >
          Your events deserve to be{' '}
          <span className="gradient-text">remembered everywhere</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg text-text-muted max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Upload photos, add notes, choose your brand style — Postmark generates your LinkedIn,
          Instagram, blog and more in seconds.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Link href="/signup">
            <Button variant="primary" size="lg" icon={<ArrowRight className="w-4 h-4" />}>
              Start for free
            </Button>
          </Link>
          <Button variant="ghost" size="lg" icon={<Play className="w-4 h-4" />}>
            Watch demo
          </Button>
        </motion.div>

        {/* Dashboard mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="relative max-w-5xl mx-auto"
        >
          <div className="animate-float">
            <div className="relative rounded-2xl overflow-hidden border border-border bg-surface p-1">
              <div className="rounded-xl bg-background overflow-hidden">
                {/* Mock dashboard header */}
                <div className="border-b border-border p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-500/60" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                      <div className="w-3 h-3 rounded-full bg-green-500/60" />
                    </div>
                    <div className="h-6 w-48 rounded bg-surface" />
                  </div>
                  <div className="flex gap-2">
                    <div className="h-8 w-20 rounded-lg bg-surface" />
                    <div className="h-8 w-24 rounded-lg bg-primary/20" />
                  </div>
                </div>
                {/* Mock content area */}
                <div className="p-6 flex gap-6">
                  {/* Sidebar mock */}
                  <div className="hidden md:flex flex-col gap-3 w-48 shrink-0">
                    {[1,2,3,4,5].map((i) => (
                      <div key={i} className={`h-10 rounded-lg ${i === 1 ? 'bg-primary/15 border border-primary/20' : 'bg-surface'}`} />
                    ))}
                  </div>
                  {/* Main content mock */}
                  <div className="flex-1 space-y-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {[1,2,3,4].map((i) => (
                        <div key={i} className="h-24 rounded-xl bg-surface border border-border p-3">
                          <div className="h-3 w-16 rounded bg-border mb-2" />
                          <div className="h-6 w-12 rounded bg-primary/20" />
                        </div>
                      ))}
                    </div>
                    <div className="h-48 rounded-xl bg-surface border border-border" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Glow effect behind mockup */}
          <div className="absolute -inset-4 bg-gradient-to-r from-primary/10 via-secondary/5 to-primary/10 rounded-3xl blur-3xl -z-10" />
        </motion.div>
      </div>
    </section>
  );
}
