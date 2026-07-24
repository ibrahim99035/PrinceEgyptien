import React from 'react';
import Container from '@/components/ui/Container';
import Badge from '@/components/ui/Badge';
import ProjectGrid from '@/components/projects/ProjectGrid';

export const generateMetadata = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params;
  return {
    title: `${slug.replace(/-/g, ' ')} | Secteurs | Prince Egyptien`,
    description: `Projets de ${slug.replace(/-/g, ' ')} réalisés par Prince Egyptien.`,
  };
};

export default async function SectorDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const sectorName = slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <div className="min-h-screen">
      <section className="relative pt-40 pb-28 px-6 overflow-hidden bg-slate-900">
        <Container className="relative z-10">
          <Badge variant="accent" className="mb-6">Secteur</Badge>
          <h1 className="text-5xl md:text-7xl font-heading font-extrabold text-white mb-6 max-w-3xl">
            {sectorName}
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl leading-relaxed">
            Découvrez nos projets dans le secteur {sectorName.toLowerCase()}.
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
