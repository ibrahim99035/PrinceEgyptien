import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Container from '@/components/ui/Container';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { Calendar, User, ChevronLeft, Share2 } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import { siteContent } from '@/lib/queries/site';

export const generateMetadata = async ({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> => {
  const { slug } = await params;
  const article = siteContent.articles.find((a) => a.slug === slug);
  if (!article) return { title: 'Article non trouvé' };

  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
    },
  };
};

export default async function ArticleDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = siteContent.articles.find((a) => a.slug === slug);
  if (!article) notFound();

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    datePublished: article.date,
    author: {
      '@type': 'Organization',
      name: 'Le Prince Egyptien',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Le Prince Egyptien',
    },
  };

  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <article className="pt-40 pb-24">
        <Container className="max-w-4xl">
          <Button href="/actualites" variant="ghost" size="sm" className="mb-8">
            <ChevronLeft className="w-4 h-4 mr-1" /> Retour aux actualités
          </Button>

          <Badge variant="accent" className="mb-6">
            {article.category}
          </Badge>
          <h1 className="text-4xl md:text-6xl font-heading font-extrabold text-slate-900 mb-6 leading-tight">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-sm text-slate-500 mb-12 pb-8 border-b border-slate-200">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-orange-500" />
              {formatDate(article.date)}
            </div>
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-orange-500" />
              Le Prince Egyptien
            </div>
            <button className="flex items-center gap-2 ml-auto text-orange-500 hover:text-orange-600 font-bold transition-colors">
              <Share2 className="w-4 h-4" /> Partager
            </button>
          </div>

          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden mb-12 shadow-xl">
            <Image
              src="/images/commercial_tower.png"
              alt={article.title}
              fill
              className="object-cover"
              priority
            />
          </div>

          <div className="prose prose-lg prose-slate max-w-none">
            <p className="text-xl text-slate-600 font-medium leading-relaxed mb-8">
              {article.excerpt}
            </p>
            <p className="text-slate-600 leading-relaxed mb-6">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt
              ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation
              ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
            <p className="text-slate-600 leading-relaxed mb-6">
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat
              nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia
              deserunt mollit anim id est laborum.
            </p>
          </div>
        </Container>
      </article>
    </div>
  );
}
