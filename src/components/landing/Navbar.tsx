'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'glassmorphism shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="relative w-8 h-8 flex items-center justify-center">
            <div className="w-3 h-3 rounded-full bg-primary shadow-[0_0_12px_rgba(108,34,230,0.8)] group-hover:shadow-[0_0_20px_rgba(108,34,230,1)] transition-shadow duration-300" />
          </div>
          <span className="text-xl font-bold text-text-primary tracking-tight" style={{ fontFamily: 'var(--font-heading)' }}>
            Postmark
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="nav-link-hover text-sm text-text-muted hover:text-text-primary transition-colors">Features</a>
          <a href="#pricing" className="nav-link-hover text-sm text-text-muted hover:text-text-primary transition-colors">Pricing</a>
          <a href="#testimonials" className="nav-link-hover text-sm text-text-muted hover:text-text-primary transition-colors">Testimonials</a>
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link href="/signin">
            <Button variant="ghost" size="sm">Sign in</Button>
          </Link>
          <Link href="/signup">
            <Button variant="primary" size="sm">Get started free</Button>
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 text-text-muted hover:text-text-primary transition-colors"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
        >
          {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden glassmorphism border-t border-border"
        >
          <div className="px-6 py-4 flex flex-col gap-4">
            <a href="#features" className="text-sm text-text-muted hover:text-text-primary" onClick={() => setIsMobileOpen(false)}>Features</a>
            <a href="#pricing" className="text-sm text-text-muted hover:text-text-primary" onClick={() => setIsMobileOpen(false)}>Pricing</a>
            <a href="#testimonials" className="text-sm text-text-muted hover:text-text-primary" onClick={() => setIsMobileOpen(false)}>Testimonials</a>
            <div className="flex gap-3 pt-2">
              <Link href="/signin"><Button variant="ghost" size="sm">Sign in</Button></Link>
              <Link href="/signup"><Button variant="primary" size="sm">Get started free</Button></Link>
            </div>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
