import React from 'react';
import Link from 'next/link';
import { Briefcase, Camera, MessageSquare } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface/50">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-3 h-3 rounded-full bg-primary shadow-[0_0_12px_rgba(108,34,230,0.8)]" />
              <span className="text-lg font-bold" style={{ fontFamily: 'var(--font-heading)' }}>
                Postmark
              </span>
            </Link>
            <p className="text-sm text-text-muted leading-relaxed">
              Turn every event into content.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-sm font-semibold mb-4">Product</h4>
            <ul className="space-y-3">
              <li><a href="#features" className="text-sm text-text-muted hover:text-text-primary transition-colors">Features</a></li>
              <li><a href="#pricing" className="text-sm text-text-muted hover:text-text-primary transition-colors">Pricing</a></li>
              <li><a href="#" className="text-sm text-text-muted hover:text-text-primary transition-colors">Changelog</a></li>
              <li><a href="#" className="text-sm text-text-muted hover:text-text-primary transition-colors">API Docs</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold mb-4">Company</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-text-muted hover:text-text-primary transition-colors">About</a></li>
              <li><a href="#" className="text-sm text-text-muted hover:text-text-primary transition-colors">Blog</a></li>
              <li><a href="#" className="text-sm text-text-muted hover:text-text-primary transition-colors">Contact</a></li>
              <li><a href="#" className="text-sm text-text-muted hover:text-text-primary transition-colors">Careers</a></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-sm font-semibold mb-4">Connect</h4>
            <div className="flex gap-4">
              <a href="#" className="w-9 h-9 rounded-lg bg-surface border border-border flex items-center justify-center text-text-muted hover:text-primary hover:border-primary/30 transition-all duration-300">
                <Briefcase className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-surface border border-border flex items-center justify-center text-text-muted hover:text-primary hover:border-primary/30 transition-all duration-300">
                <Camera className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-surface border border-border flex items-center justify-center text-text-muted hover:text-primary hover:border-primary/30 transition-all duration-300">
                <MessageSquare className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 text-center">
          <p className="text-xs text-text-muted">© 2025 Postmark. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
