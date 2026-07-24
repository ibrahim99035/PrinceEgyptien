import React from 'react';
import { cn } from '@/lib/utils';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
  id?: string;
}

export default function Section({
  children,
  className,
  dark = false,
  id,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        'py-20 md:py-28',
        dark && 'bg-slate-900 text-white',
        !dark && 'bg-slate-50',
        className
      )}
    >
      {children}
    </section>
  );
}
