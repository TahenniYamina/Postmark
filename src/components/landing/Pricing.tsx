'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import Link from 'next/link';
import Button from '@/components/ui/Button';

const plans = [
  {
    name: 'Starter',
    price: 'Free',
    period: '',
    description: 'Perfect for trying out Postmark with your first events.',
    features: [
      '3 events per month',
      '1 brand kit',
      'All 4 platforms',
      'Basic photo frames',
      'Email support',
    ],
    highlighted: false,
    cta: 'Get started free',
  },
  {
    name: 'Pro',
    price: '$29',
    period: '/mo',
    description: 'For professionals who run events regularly.',
    features: [
      'Unlimited events',
      'Unlimited brand kits',
      'All 4 platforms',
      'All photo frames',
      'Priority generation',
      'Content library',
      'Team collaboration',
      'Priority support',
    ],
    highlighted: true,
    cta: 'Start Pro trial',
    badge: 'Most popular',
  },
  {
    name: 'Agency',
    price: '$99',
    period: '/mo',
    description: 'For agencies managing multiple clients and organizations.',
    features: [
      'Everything in Pro',
      'Multiple organizations',
      'White label branding',
      'API access',
      'n8n automation',
      'Custom webhooks',
      'Dedicated support',
      'Analytics dashboard',
    ],
    highlighted: false,
    cta: 'Contact sales',
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 relative">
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
            Simple, transparent pricing
          </h2>
          <p className="text-text-muted text-lg max-w-xl mx-auto">
            Start free, upgrade when you need more. No hidden fees.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative rounded-2xl p-6 ${
                plan.highlighted
                  ? 'bg-surface border-2 border-primary shadow-[0_0_30px_rgba(108,34,230,0.2)]'
                  : 'bg-surface border border-border'
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-primary text-white shadow-[0_0_15px_rgba(108,34,230,0.5)]">
                    {plan.badge}
                  </span>
                </div>
              )}
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-3">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  {plan.period && <span className="text-text-muted">{plan.period}</span>}
                </div>
                <p className="text-sm text-text-muted">{plan.description}</p>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm">
                    <Check className="w-4 h-4 text-primary shrink-0" />
                    <span className="text-text-muted">{feature}</span>
                  </li>
                ))}
              </ul>
              <Link href="/signup" className="block">
                <Button
                  variant={plan.highlighted ? 'primary' : 'ghost'}
                  className="w-full"
                >
                  {plan.cta}
                </Button>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
