import React from 'react';

interface BadgeProps {
  variant: 'draft' | 'generating' | 'generated' | 'published' | 'pending' | 'default';
  children: React.ReactNode;
  className?: string;
}

export default function Badge({ variant, children, className = '' }: BadgeProps) {
  const variants = {
    draft: 'bg-gray-500/15 text-gray-400 shadow-[0_0_8px_rgba(156,163,175,0.15)]',
    generating: 'bg-yellow-500/15 text-yellow-400 shadow-[0_0_8px_rgba(245,158,11,0.15)]',
    generated: 'bg-primary/15 text-primary shadow-[0_0_8px_rgba(108,34,230,0.15)]',
    published: 'bg-green-500/15 text-green-400 shadow-[0_0_8px_rgba(34,197,94,0.15)]',
    pending: 'bg-yellow-500/15 text-yellow-400 shadow-[0_0_8px_rgba(245,158,11,0.15)]',
    default: 'bg-primary/15 text-primary shadow-[0_0_8px_rgba(108,34,230,0.15)]',
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
