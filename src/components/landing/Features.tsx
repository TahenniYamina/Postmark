'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Palette, Frame, Monitor, Users, Webhook } from 'lucide-react';

const features = [
  {
    icon: Sparkles,
    title: 'AI Content Generation',
    description: 'Automatically generate platform-optimized content for LinkedIn, Instagram, Twitter, and blogs from your event data.',
  },
  {
    icon: Palette,
    title: 'Custom Brand Kits',
    description: 'Save and reuse your brand colors, fonts, and styles across all your events for consistent branded content.',
  },
  {
    icon: Frame,
    title: 'Photo Frame Editor',
    description: 'Apply stunning photo frames — from minimal borders to neon glow effects — matching your brand aesthetic.',
  },
  {
    icon: Monitor,
    title: 'Multi-platform Output',
    description: 'One upload, four platforms. Get content tailored for LinkedIn, Instagram, Twitter, and long-form blogs.',
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description: 'Invite team members to your organization. Review, edit, and approve content before publishing.',
  },
  {
    icon: Webhook,
    title: 'n8n Automation Ready',
    description: 'Connect Postmark to your existing workflows via n8n webhooks. Automate content generation at scale.',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2
            className="text-4xl font-semibold mb-4"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Everything you need to turn events into content
          </h2>
          <p className="text-text-muted text-lg max-w-2xl mx-auto">
            Powerful features designed for event professionals who want to maximize their content impact.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="animated-gradient-border group"
            >
              <div className="bg-surface rounded-2xl p-6 h-full">
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-5 group-hover:shadow-[0_0_20px_rgba(108,34,230,0.3)] transition-shadow duration-300">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
