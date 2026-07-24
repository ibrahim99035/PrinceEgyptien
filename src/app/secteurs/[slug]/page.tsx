import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Container from '@/components/ui/Container';
import Badge from '@/components/ui/Badge';
import ProjectGrid from '@/components/projects/ProjectGrid';
import { siteContent } from '@/lib/queries/site';

export const generateMetadata = async ({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> => {
  const { slug } = await params;
  const sector = siteContent.sectors.find((s) => s.slug === slug);
  if (!sector) return { title: 'Secteur non trouvé' };

  return {
    title: `${sector.title} | Secteurs`,
    description: sector.description,
    openGraph: {
      title: sector.title,
      description: sector.description,
    },
  };
};

export default async function SectorDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const sector = siteContent.sectors.find((s) => s.slug === slug);
  if (!sector) notFound();

  return (
    <div className="min-h-screen">
      <section className="relative pt-40 pb-28 px-6 overflow-hidden bg-slate-900">
        <Container className="relative z-10">
          <Badge variant="accent" className="mb-6">Secteur</Badge>
          <h1 className="text-5xl md:text-7xl font-heading font-extrabold text-white mb-6 max-w-3xl">
            {sector.title}
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl leading-relaxed">
            {sector.description}
          </p>
        </Container>
      </section>

      <section className="py-24 bg-slate-50">
        <Container>
          <ProjectGrid />
        </Container>
      </section>
    </div>
  );
}
