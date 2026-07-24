import React from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'glass';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  external?: boolean;
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  className,
  onClick,
  type = 'button',
  disabled = false,
  external = false,
}: ButtonProps) {
  const baseClasses = cn(
    'inline-flex items-center justify-center font-bold rounded-xl transition-all duration-300',
    'focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:ring-offset-2',
    'disabled:opacity-50 disabled:pointer-events-none',
    {
      'bg-orange-500 hover:bg-orange-600 text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0':
        variant === 'primary',
      'bg-slate-100 hover:bg-slate-200 text-slate-900 border border-slate-200 hover:border-slate-300':
        variant === 'secondary',
      'border-2 border-slate-300 hover:border-orange-500 text-slate-700 hover:text-orange-600 bg-transparent hover:bg-orange-500/5':
        variant === 'outline',
      'text-slate-600 hover:text-orange-500 bg-transparent hover:bg-slate-100':
        variant === 'ghost',
      'bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 hover:border-white/30':
        variant === 'glass',
      'px-4 py-2 text-sm': size === 'sm',
      'px-6 py-3 text-base': size === 'md',
      'px-8 py-4 text-lg': size === 'lg',
    }
  );

  if (href) {
    return (
      <Link
        href={href}
        className={baseClasses}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={baseClasses}
    >
      {children}
    </button>
  );
}
