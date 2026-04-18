'use client';

import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  glass?: boolean;
  hover?: boolean;
  onClick?: () => void;
}

export default function Card({ children, className = '', glass = false, hover = true, onClick }: CardProps) {
  const base = glass
    ? 'glassmorphism rounded-2xl p-6'
    : 'bg-surface border border-border rounded-2xl p-6';
  
  const hoverClass = hover ? 'animated-gradient-border' : '';

  return (
    <div
      className={`${base} ${hoverClass} ${onClick ? 'cursor-pointer' : ''} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
}
