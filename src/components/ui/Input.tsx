'use client';

import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export default function Input({ label, error, helperText, className = '', ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-sm font-medium text-text-primary">
          {label}
        </label>
      )}
      <input
        className={`w-full px-4 py-3 bg-input-bg border rounded-[10px] text-text-primary placeholder:text-text-muted text-sm transition-all duration-300 focus:outline-none ${
          error
            ? 'border-red-500/50 focus:border-red-500 shadow-[0_0_10px_rgba(239,68,68,0.2)] focus:shadow-[0_0_15px_rgba(239,68,68,0.3)]'
            : 'border-border focus:border-primary focus:shadow-[0_0_0_3px_rgba(108,34,230,0.3)]'
        } ${className}`}
        {...props}
      />
      {error && <span className="text-xs text-red-400">{error}</span>}
      {helperText && !error && <span className="text-xs text-text-muted">{helperText}</span>}
    </div>
  );
}

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export function Textarea({ label, error, className = '', ...props }: TextareaProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-sm font-medium text-text-primary">
          {label}
        </label>
      )}
      <textarea
        className={`w-full px-4 py-3 bg-input-bg border rounded-[10px] text-text-primary placeholder:text-text-muted text-sm transition-all duration-300 focus:outline-none resize-y min-h-[100px] ${
          error
            ? 'border-red-500/50 focus:border-red-500'
            : 'border-border focus:border-primary focus:shadow-[0_0_0_3px_rgba(108,34,230,0.3)]'
        } ${className}`}
        {...props}
      />
      {error && <span className="text-xs text-red-400">{error}</span>}
    </div>
  );
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { value: string; label: string }[];
}

export function Select({ label, error, options, className = '', ...props }: SelectProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-sm font-medium text-text-primary">
          {label}
        </label>
      )}
      <select
        className={`w-full px-4 py-3 bg-input-bg border rounded-[10px] text-text-primary text-sm transition-all duration-300 focus:outline-none appearance-none cursor-pointer ${
          error
            ? 'border-red-500/50 focus:border-red-500'
            : 'border-border focus:border-primary focus:shadow-[0_0_0_3px_rgba(108,34,230,0.3)]'
        } ${className}`}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <span className="text-xs text-red-400">{error}</span>}
    </div>
  );
}
