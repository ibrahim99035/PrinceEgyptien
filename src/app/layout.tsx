import type { Metadata } from 'next';
import { Inter, Outfit } from 'next/font/google';
import './globals.css';
import AppShell from '@/components/layout/AppShell';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
});

export const metadata: Metadata = {
  title: 'Prince Egyptien | Construction d\'Exception',
  description:
    'Votre partenaire de confiance pour vos projets de construction résidentiels, commerciaux et industriels au Maroc.',
  keywords: ['construction', 'Maroc', 'génie civil', 'architecture', 'rénovation'],
  openGraph: {
    title: 'Prince Egyptien | Construction d\'Exception',
    description: 'Expert en construction et génie civil au Maroc.',
    locale: 'fr_FR',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body
        className={`${inter.variable} ${outfit.variable} font-sans min-h-screen bg-slate-50 text-slate-900 antialiased flex flex-col selection:bg-orange-500/30`}
      >
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
