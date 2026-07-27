import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Container from '@/components/ui/Container';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import RelatedProjectsCarousel from '@/components/projects/RelatedProjectsCarousel';
import { ChevronRight, CheckCircle2 } from 'lucide-react';
import { siteContent } from '@/lib/queries/site';

export const generateMetadata = async ({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> => {
  const { slug } = await params;
  const service = siteContent.services.find((s) => s.slug === slug);
  if (!service) return { title: 'Service non trouvé' };

  return {
    title: service.title,
    description: service.description,
    openGraph: {
      title: service.title,
      description: service.description,
    },
  };
};

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = siteContent.services.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <div className="min-h-screen">
      <section className="relative pt-40 pb-28 px-6 overflow-hidden bg-slate-900">
        <Container className="relative z-10">
          <Badge variant="accent" className="mb-6">Service</Badge>
          <h1 className="text-5xl md:text-7xl font-heading font-extrabold text-white mb-6 max-w-3xl">
            {service.title}
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl leading-relaxed">
            {service.description}
          </p>
        </Container>
      </section>

      <section className="py-24 bg-slate-50">
        <Container>
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
              <p>Le Prince Egyptien vous accompagne dans tous vos projets de {service.title.toLowerCase()} avec une équipe d&apos;experts dédiée.</p>
              <p>Notre approche combine innovation technique, respect des délais et engagement qualité pour livrer des résultats exceptionnels.</p>
              <div className="space-y-3 pt-6">
                {['Étude de faisabilité', 'Conception détaillée', 'Exécution et suivi', 'Livraison clé en main'].map((step) => (
                  <div key={step} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0" />
                    <span className="font-medium text-slate-900">{step}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-lg">
              <h3 className="text-xl font-bold text-slate-900 mb-6">Vous avez un projet ?</h3>
              <p className="text-slate-600 mb-8">Parlez-nous de vos besoins. Notre équipe vous propose une solution adaptée.</p>
              <Button href="/contact" variant="primary" size="md" className="w-full">
                Demander un devis <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-24 bg-white">
        <Container>
          <h2 className="text-3xl font-heading font-extrabold text-slate-900 mb-8">Projets associés</h2>
          <RelatedProjectsCarousel projects={[]} />
          <div className="mt-8 text-center">
            <Button href="/realisations" variant="outline">
              Voir toutes les réalisations <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
}
