import type { Metadata } from 'next';
import { Inter, Outfit } from 'next/font/google';
import './globals.css';
import AppShell from '@/components/layout/AppShell';
import OrganizationSchema from '@/components/seo/OrganizationSchema';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
});

const brandFontsUrl =
  'https://fonts.googleapis.com/css2?family=Cinzel:wght@700&family=Cormorant+Garamond:wght@700&display=swap';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://princeegyptien.ma';

export const viewport = {
  themeColor: '#0f172a',
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Le Prince Egyptien | Construction d'Exception",
    template: "%s | Le Prince Egyptien",
  },
  description:
    "Votre partenaire de confiance pour vos projets de construction résidentiels, commerciaux et industriels au Maroc.",
  keywords: ['construction', 'Maroc', 'génie civil', 'architecture', 'rénovation', 'bâtiment', 'Casablanca'],
  openGraph: {
    type: 'website',
    locale: 'fr_FR',
    siteName: 'Le Prince Egyptien',
    title: "Le Prince Egyptien | Construction d'Exception",
    description: 'Expert en construction et génie civil au Maroc depuis 2005.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Le Prince Egyptien | Construction d'Exception",
    description: 'Expert en construction et génie civil au Maroc depuis 2005.',
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href={brandFontsUrl} rel="stylesheet" />
      </head>
      <body
        className={`${inter.variable} ${outfit.variable} font-sans min-h-screen bg-slate-50 text-slate-900 antialiased flex flex-col selection:bg-orange-500/30`}
      >
        <AppShell>
          <OrganizationSchema />
          {children}
        </AppShell>
      </body>
    </html>
  );
}
