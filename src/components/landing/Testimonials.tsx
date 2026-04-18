'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'Event Director',
    company: 'Bright Events Co.',
    avatar: 'SC',
    content: 'Postmark cut our content turnaround from days to minutes. The branded photo frames alone saved us hours of design work per event.',
    rating: 5,
  },
  {
    name: 'Marcus Williams',
    role: 'Marketing Lead',
    company: 'TechConf Global',
    avatar: 'MW',
    content: 'We run 50+ events a year. Postmark\'s automation via n8n means our content goes live before attendees even leave the venue.',
    rating: 5,
  },
  {
    name: 'Elena Rodriguez',
    role: 'Agency Owner',
    company: 'Spark Agency',
    avatar: 'ER',
    content: 'The multi-org support is a game changer for our agency. Each client gets their own brand kit and we manage everything from one dashboard.',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 relative">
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
            Loved by event professionals
          </h2>
          <p className="text-text-muted text-lg max-w-xl mx-auto">
            See what teams are saying about Postmark.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 overflow-x-auto md:overflow-visible pb-4 md:pb-0">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="min-w-[300px] md:min-w-0 bg-surface border border-border rounded-2xl p-6 hover:border-primary/20 transition-colors duration-300"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-text-primary text-sm leading-relaxed mb-6">&ldquo;{t.content}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/15 border border-primary/20 flex items-center justify-center">
                  <span className="text-xs font-semibold text-primary">{t.avatar}</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-text-primary">{t.name}</p>
                  <p className="text-xs text-text-muted">{t.role} · {t.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
