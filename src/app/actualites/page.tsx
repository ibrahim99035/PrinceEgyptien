import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Container from '@/components/ui/Container';
import Badge from '@/components/ui/Badge';
import Section from '@/components/ui/Section';
import TextReveal from '@/components/interactive/TextReveal';
import { Calendar, ChevronRight, ArrowUpRight } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import { siteContent } from '@/lib/queries/site';

const imageMap: Record<string, string> = {
  'innovation-construction-durable-2025': '/images/commercial_tower.png',
  'livraison-complexe-sportif': '/images/modern_villa.png',
  'normes-parasismiques-2025': '/images/commercial_tower.png',
  'materiaux-eco-responsables': '/images/modern_villa.png',
  'prix-excellence-construction': '/images/commercial_tower.png',
};

export const metadata = {
  title: 'Actualités | Le Prince Egyptien',
  description: "Suivez l'actualité de Le Prince Egyptien : projets, innovations, distinctions et guide de la construction.",
};

export default function NewsPage() {
  return (
    <div className="min-h-screen">
      <section className="relative pt-40 pb-28 px-6 overflow-hidden bg-slate-900">
        <Container className="relative z-10">
          <Badge variant="accent" className="mb-6">Actualités</Badge>
          <TextReveal as="h1" className="text-5xl md:text-7xl font-heading font-extrabold text-white mb-6 max-w-3xl">
            Actualités & Guides
          </TextReveal>
          <p className="text-xl text-slate-300 max-w-2xl leading-relaxed">
            Suivez nos projets, découvrez nos innovations et restez informé des dernières tendances du secteur.
          </p>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {siteContent.articles.map((article) => (
              <Link
                key={article.slug}
                href={`/actualites/${article.slug}`}
                className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:border-orange-500/30 shadow-md hover:shadow-2xl transition-all duration-500"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={imageMap[article.slug] ?? '/images/modern_villa.png'}
                    alt={article.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-xs font-bold text-slate-900 rounded-full">
                      {article.category}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4 w-8 h-8 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowUpRight className="w-4 h-4 text-white" />
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
                    <Calendar className="w-3 h-3" />
                    {formatDate(article.date)}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-orange-600 transition-colors mb-3 leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-2">
                    {article.excerpt}
                  </p>
                  <div className="mt-4 flex items-center text-sm font-bold text-orange-500 group-hover:gap-2 transition-all">
                    Lire l&apos;article <ChevronRight className="w-4 h-4 ml-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </Section>
    </div>
  );
}
