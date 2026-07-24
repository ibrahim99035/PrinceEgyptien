'use client';

import { useState, useMemo } from 'react';
import Image, { ImageProps } from 'next/image';

interface SafeImageProps extends Omit<ImageProps, 'src' | 'onError'> {
  src: string;
  fallback?: string;
}

const STORAGE_HOST = process.env.NEXT_PUBLIC_SUPABASE_URL
  ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).hostname
  : 'supabase.co';

export default function SafeImage({ src, fallback = '/images/modern_villa.png', alt, sizes, ...props }: SafeImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [errored, setErrored] = useState(false);

  const isStorage = useMemo(() => currentSrc.includes(STORAGE_HOST), [currentSrc]);
  const defaultSizes = props.fill ? '(max-width: 768px) 100vw, 50vw' : undefined;

  if (errored) {
    return (
      <Image
        src={fallback}
        alt={alt}
        sizes={sizes || defaultSizes}
        {...props}
      />
    );
  }

  return (
    <Image
      src={currentSrc}
      alt={alt}
      sizes={sizes || defaultSizes}
      unoptimized={isStorage || undefined}
      {...props}
      onError={() => {
        if (currentSrc !== fallback) {
          setCurrentSrc(fallback);
        } else {
          setErrored(true);
        }
      }}
    />
  );
}
