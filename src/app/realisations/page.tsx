import React from 'react';
import Container from '@/components/ui/Container';
import Badge from '@/components/ui/Badge';
import ProjectGrid from '@/components/projects/ProjectGrid';
import ProjectFilterBar from '@/components/projects/ProjectFilterBar';
import { HardHat, ArrowDown } from 'lucide-react';
import { getPublishedProjects } from '@/lib/queries/projects';

export const metadata = {
  title: 'Nos Réalisations | Le Prince Egyptien',
  description:
    'Découvrez les projets exceptionnels de construction réalisés par Le Prince Egyptien : résidentiel, commercial, infrastructure et santé.',
};

export default async function RealisationsPage() {
  const projects = await getPublishedProjects();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-orange-500/30">
      <section className="relative pt-40 pb-24 px-6 overflow-hidden bg-slate-950">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,168,83,0.08),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(212,168,83,0.05),transparent_50%)]" />

        <Container className="relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-8">
            <div className="max-w-2xl">
              <Badge variant="accent" className="mb-6">
                Notre Portfolio
              </Badge>
              <h1 className="text-5xl md:text-7xl font-heading font-extrabold tracking-tight mb-6 text-white">
                Nos{' '}
                <span className="gradient-text">Réalisations</span>
              </h1>
              <p className="text-lg md:text-xl text-slate-300 leading-relaxed max-w-xl">
                Découvrez notre portefeuille de projets d&apos;exception. De l&apos;infrastructure
                monumentale aux résidences de luxe, l&apos;excellence est notre fondation.
              </p>
            </div>
            <div className="hidden md:flex items-center gap-4 text-slate-400 text-sm">
              <HardHat className="w-5 h-5 text-orange-500" />
              <span className="font-medium">
                <strong className="text-white">20+</strong> ans d&apos;excellence
              </span>
            </div>
          </div>

          <ProjectFilterBar />
        </Container>
      </section>

      <section className="py-24 bg-slate-50">
        <Container>
          <p className="text-sm text-slate-500 font-medium mb-8">
            <span className="text-slate-900 font-bold">{projects.length}</span> projets trouvés
          </p>

          <ProjectGrid />

          {projects.length > 9 && (
            <div className="mt-16 text-center">
              <button className="px-8 py-4 bg-white border-2 border-slate-200 hover:border-orange-500 text-slate-700 hover:text-orange-600 font-bold rounded-xl transition-all hover:-translate-y-0.5 shadow-sm inline-flex items-center gap-2">
                Charger plus de projets
                <ArrowDown className="w-4 h-4" />
              </button>
            </div>
          )}
        </Container>
      </section>
    </div>
  );
}
