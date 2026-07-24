'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const NAV_ITEMS = [
  { id: 'apercu', label: 'Aperçu' },
  { id: 'galerie', label: 'Galerie' },
  { id: 'chronologie', label: 'Chronologie' },
  { id: 'details', label: 'Détails techniques' },
  { id: 'similaires', label: 'Projets similaires' },
];

export default function StickySubNav() {
  const [active, setActive] = useState('apercu');
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 500);

      // Track sections
      const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= 200) {
            setActive(NAV_ITEMS[i].id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isSticky
          ? 'bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-lg py-0'
          : 'bg-transparent py-0'
      }`}
      style={{ top: isSticky ? '0' : '80px' }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <nav
          className={`flex space-x-1 overflow-x-auto scrollbar-hide transition-all ${
            isSticky ? 'py-3' : 'py-5'
          }`}
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={`relative px-4 py-2 text-sm font-bold whitespace-nowrap rounded-lg transition-all ${
                active === item.id
                  ? 'text-orange-600'
                  : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {active === item.id && (
                <motion.div
                  layoutId="activeSubPill"
                  className="absolute inset-0 bg-orange-50 rounded-lg -z-10"
                  transition={{ type: 'spring', bounce: 0.15, duration: 0.4 }}
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}
