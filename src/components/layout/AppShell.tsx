'use client';

import { usePathname } from 'next/navigation';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import SmoothScroll from '@/components/interactive/SmoothScroll';
import ScrollProgressBar from '@/components/interactive/ScrollProgressBar';
import PageTransition from '@/components/interactive/PageTransition';

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');

  if (isAdmin) {
    return (
      <SmoothScroll>
        {children}
        <div className="noise-overlay" />
      </SmoothScroll>
    );
  }

  return (
    <SmoothScroll>
      <ScrollProgressBar />
      <Header />
      <main className="flex-1">
        <PageTransition>{children}</PageTransition>
      </main>
      <Footer />
      <div className="noise-overlay" />
    </SmoothScroll>
  );
}
