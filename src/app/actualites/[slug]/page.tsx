import React from 'react';
import Image from 'next/image';
import Container from '@/components/ui/Container';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { Calendar, User, ChevronLeft, Share2 } from 'lucide-react';
import { formatDate } from '@/lib/utils';

export const generateMetadata = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params;
  return {
    title: `${slug.replace(/-/g, ' ')} | Actualités | Prince Egyptien`,
    description: `Article : ${slug.replace(/-/g, ' ')}`,
  };
};

export default async function ArticleDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  return (
    <div className="min-h-screen">
      <article className="pt-40 pb-24">
        <Container className="max-w-4xl">
          <Button href="/actualites" variant="ghost" size="sm" className="mb-8">
            <ChevronLeft className="w-4 h-4 mr-1" /> Retour aux actualités
          </Button>

          <Badge variant="accent" className="mb-6">Actualité</Badge>
          <h1 className="text-4xl md:text-6xl font-heading font-extrabold text-slate-900 mb-6 leading-tight">
            {slug.replace(/-/g, ' ')}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-sm text-slate-500 mb-12 pb-8 border-b border-slate-200">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-orange-500" />
              {formatDate('2025-07-20')}
            </div>
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-orange-500" />
              Prince Egyptien
            </div>
            <button className="flex items-center gap-2 ml-auto text-orange-500 hover:text-orange-600 font-bold transition-colors">
              <Share2 className="w-4 h-4" /> Partager
            </button>
          </div>

          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden mb-12 shadow-xl">
            <Image
              src="/images/commercial_tower.png"
              alt={slug.replace(/-/g, ' ')}
              fill
              className="object-cover"
              priority
            />
          </div>

          <div className="prose prose-lg prose-slate max-w-none">
            <p className="text-xl text-slate-600 font-medium leading-relaxed mb-8">
              Découvrez les dernières actualités de Prince Egyptien. Cet article présente
              les informations clés sur ce sujet passionnant.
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
