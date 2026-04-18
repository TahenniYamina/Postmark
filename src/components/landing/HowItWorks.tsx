'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Upload, Palette, Zap } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: Upload,
    title: 'Upload your event photos and notes',
    description: 'Drag and drop your event photos and add key details about what happened.',
  },
  {
    number: '02',
    icon: Palette,
    title: 'Choose your brand colors, fonts, and photo frames',
    description: 'Select from saved brand kits or customize colors, typography, and frame styles.',
  },
  {
    number: '03',
    icon: Zap,
    title: 'Get polished content for every platform instantly',
    description: 'AI generates LinkedIn posts, Instagram captions, blog summaries, and tweets — all branded.',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-24 relative">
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
            How it works
          </h2>
          <p className="text-text-muted text-lg max-w-xl mx-auto">
            Three simple steps from event photos to polished, branded content.
          </p>
        </motion.div>

        <div className="relative grid md:grid-cols-3 gap-8 md:gap-12">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-16 left-[calc(16.67%+40px)] right-[calc(16.67%+40px)] h-[2px] bg-gradient-to-r from-primary/50 via-secondary/50 to-primary/50" />

          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative flex flex-col items-center text-center"
            >
              <div className="relative z-10 w-20 h-20 rounded-2xl bg-surface border border-border flex items-center justify-center mb-6 group hover:border-primary/30 transition-all duration-300">
                <step.icon className="w-8 h-8 text-primary" />
                <div className="absolute -top-3 -right-3 w-7 h-7 rounded-full bg-primary flex items-center justify-center shadow-[0_0_12px_rgba(108,34,230,0.5)]">
                  <span className="text-xs font-bold text-white">{i + 1}</span>
                </div>
              </div>
              <h3 className="text-lg font-semibold mb-3">{step.title}</h3>
              <p className="text-text-muted text-sm leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
