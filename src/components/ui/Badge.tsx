import React from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'accent' | 'outline' | 'success';
  className?: string;
}

export default function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full',
        {
          'bg-slate-900 text-white': variant === 'default',
          'bg-orange-500 text-white': variant === 'accent',
          'bg-transparent border border-slate-300 text-slate-600': variant === 'outline',
          'bg-emerald-100 text-emerald-800': variant === 'success',
        },
        className
      )}
    >
      {children}
    </span>
  );
}
