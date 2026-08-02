import React from 'react';

export default function BrandMark({ className = '' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      className={className}
      aria-hidden="true"
    >
      <rect width="32" height="32" rx="6" fill="#0F172A" />
      <path d="M14 6 L16 3 L18 6 L16 5 Z" fill="#F59E0B" />
      <path d="M16 7 L7 25 H11 L13 21 H19 L21 25 H25 L16 7 Z M14 18 L16 13 L18 18 H14 Z" fill="#F59E0B" />
      <rect x="6" y="27" width="20" height="1.5" rx="0.75" fill="#F97316" />
    </svg>
  );
}
