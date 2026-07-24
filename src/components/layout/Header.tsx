'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
  { href: '/', label: 'Accueil' },
  {
    label: 'Expertises',
    children: [
      { href: '/services', label: 'Nos Services' },
      { href: '/prestations', label: 'Prestations & Tarifs' },
      { href: '/secteurs', label: 'Secteurs d\'activité' },
      { href: '/realisations', label: 'Réalisations' },
    ],
  },
  { href: '/a-propos', label: 'À propos' },
  { href: '/actualites', label: 'Actualités' },
  { href: '/carrieres', label: 'Carrières' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-slate-900/95 lg:bg-slate-900/90 lg:backdrop-blur-xl shadow-2xl py-3'
          : 'bg-gradient-to-b from-slate-900/40 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 z-50 group">
          <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-500 rounded-xl flex items-center justify-center font-bold text-white text-lg shadow-lg group-hover:shadow-orange-500/30 transition-shadow">
            PE
          </div>
          <span className={`font-heading font-extrabold text-xl tracking-tight transition-colors ${
            isScrolled ? 'text-white' : 'text-white drop-shadow-md'
          }`}>
            Prince Egyptien
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            if ('children' in link && link.children) {
              return (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(link.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    className={`flex items-center gap-1 px-4 py-2 text-sm font-semibold rounded-lg transition-all ${
                      isScrolled
                        ? 'text-slate-300 hover:text-white hover:bg-white/10'
                        : 'text-slate-100 drop-shadow-md hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {link.label}
                    <ChevronDown className={`w-4 h-4 transition-transform ${openDropdown === link.label ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {openDropdown === link.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.96 }}
                        transition={{ duration: 0.15, ease: 'easeOut' }}
                        className="absolute top-full left-0 mt-1 w-56 bg-slate-900/95 backdrop-blur-xl border border-slate-700/50 rounded-xl shadow-2xl overflow-hidden"
                      >
                        {link.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="block px-5 py-3 text-sm font-medium text-slate-300 hover:text-white hover:bg-orange-500/10 transition-colors border-b border-slate-800/50 last:border-0"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }
            return (
              <Link
                key={link.href}
                href={link.href!}
                className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all ${
                  isScrolled
                    ? 'text-slate-300 hover:text-white hover:bg-white/10'
                    : 'text-slate-100 drop-shadow-md hover:text-white hover:bg-white/10'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/contact"
            className="ml-4 px-6 py-2.5 bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white font-bold rounded-xl transition-all hover:-translate-y-0.5 shadow-lg shadow-orange-500/25"
          >
            Contact
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button
          className={`lg:hidden z-50 p-2 rounded-xl transition-colors ${
            mobileMenuOpen ? 'bg-white/10 text-white' : 'text-white hover:bg-white/10'
          }`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Mobile Nav */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-900/98 backdrop-blur-2xl z-40 flex flex-col"
            >
              <div className="flex-1 flex flex-col justify-center items-center gap-2 px-8">
                {NAV_LINKS.map((link) => {
                  if ('children' in link && link.children) {
                    return (
                      <div key={link.label} className="w-full max-w-sm">
                        <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-3 mt-6">
                          {link.label}
                        </p>
                        <div className="flex flex-col gap-1">
                          {link.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className="text-2xl font-bold text-white hover:text-orange-500 py-3 transition-colors"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    );
                  }
                  return (
                    <Link
                      key={link.href}
                      href={link.href!}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-3xl font-bold text-white hover:text-orange-500 py-3 transition-colors w-full max-w-sm"
                    >
                      {link.label}
                    </Link>
                  );
                })}
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-8 w-full max-w-sm px-8 py-4 bg-gradient-to-r from-orange-500 to-amber-600 text-white font-bold text-center rounded-xl text-lg shadow-xl"
                >
                  Demander un devis
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
