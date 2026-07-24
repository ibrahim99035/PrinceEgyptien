import React from 'react';
import Link from 'next/link';
import SocialIcons from './SocialIcons';
import { MapPin, Phone, Mail, ChevronRight, ArrowUp } from 'lucide-react';

const footerLinks = [
  {
    title: 'Expertises',
    links: [
      { label: 'Construction', href: '/services/construction' },
      { label: 'Rénovation', href: '/services/renovation' },
      { label: 'Génie Civil', href: '/services/genie-civil' },
      { label: 'Nos Réalisations', href: '/realisations' },
    ],
  },
  {
    title: 'Secteurs',
    links: [
      { label: 'Résidentiel', href: '/secteurs/residentiel' },
      { label: 'Commercial', href: '/secteurs/commercial' },
      { label: 'Industriel', href: '/secteurs/industriel' },
      { label: 'Infrastructure', href: '/secteurs/infrastructure' },
    ],
  },
  {
    title: 'Entreprise',
    links: [
      { label: 'À propos', href: '/a-propos' },
      { label: 'Actualités', href: '/actualites' },
      { label: 'Carrières', href: '/carrieres' },
      { label: 'Contact', href: '/contact' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative bg-slate-950 text-slate-400 border-t border-slate-800/50">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,168,83,0.03),transparent_50%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 pt-20 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-12 lg:gap-20 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6 group">
              <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-600 rounded-xl flex items-center justify-center font-bold text-white shadow-lg">
                PE
              </div>
              <span className="font-heading font-extrabold text-xl text-white">
                Prince Egyptien
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed mb-8 max-w-sm">
              Bâtissons l&apos;avenir avec excellence. Leader dans la construction, la rénovation
              et le génie civil au Maroc depuis plus de 20 ans.
            </p>
            <div className="space-y-3 text-sm mb-8">
              <div className="flex items-center gap-3 text-slate-400">
                <MapPin className="w-4 h-4 text-orange-500 shrink-0" />
                <span>123 Boulevard de l&apos;Architecture, 75008 Paris</span>
              </div>
              <a href="tel:+33123456789" className="flex items-center gap-3 hover:text-orange-500 transition-colors">
                <Phone className="w-4 h-4 text-orange-500 shrink-0" />
                <span>+33 1 23 45 67 89</span>
              </a>
              <a href="mailto:contact@prince-egyptien.com" className="flex items-center gap-3 hover:text-orange-500 transition-colors">
                <Mail className="w-4 h-4 text-orange-500 shrink-0" />
                <span>contact@prince-egyptien.com</span>
              </a>
            </div>
            <SocialIcons />
          </div>

          {/* Link columns */}
          {footerLinks.map((col) => (
            <div key={col.title} className="lg:col-span-1">
              <h4 className="text-white font-bold text-sm mb-5 uppercase tracking-wider">
                {col.title}
              </h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-slate-400 hover:text-orange-500 transition-colors flex items-center gap-1 group/link"
                    >
                      <ChevronRight className="w-3 h-3 opacity-0 -ml-4 group-hover/link:opacity-100 group-hover/link:ml-0 transition-all" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Prince Egyptien. Tous droits réservés.</p>
          <div className="flex items-center gap-6">
            <Link href="/politique-de-confidentialite" className="hover:text-slate-300 transition-colors">
              Confidentialité
            </Link>
            <Link href="/mentions-legales" className="hover:text-slate-300 transition-colors">
              Mentions légales
            </Link>
            <a
              href="#top"
              className="flex items-center gap-1 text-slate-400 hover:text-orange-500 transition-colors"
            >
              <ArrowUp className="w-3 h-3" />
              Haut de page
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
