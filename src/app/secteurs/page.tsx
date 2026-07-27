import React from 'react';
import Link from 'next/link';
import Container from '@/components/ui/Container';
import Badge from '@/components/ui/Badge';
import Section from '@/components/ui/Section';
import TextReveal from '@/components/interactive/TextReveal';
import { Building2, Warehouse, Hospital, School, Hotel, TreePine, ChevronRight } from 'lucide-react';
import { siteContent } from '@/lib/queries/site';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  'residentiel': Building2,
  'commercial': Warehouse,
  'industriel': Hotel,
  'sante': Hospital,
  'education': School,
  'infrastructure': TreePine,
};

const countMap: Record<string, number> = {
  'residentiel': 120,
  'commercial': 85,
  'industriel': 45,
  'sante': 30,
  'education': 35,
  'infrastructure': 40,
};

export const metadata = {
  title: "Secteurs d'Activité | Le Prince Egyptien",
  description: "Découvrez les secteurs dans lesquels Le Prince Egyptien intervient : résidentiel, commercial, industriel, santé, éducation et infrastructure.",
};

export default function SectorsPage() {
  return (
    <div className="min-h-screen">
      <section className="relative pt-40 pb-28 px-6 overflow-hidden bg-slate-900">
        <Container className="relative z-10">
          <Badge variant="accent" className="mb-6">Nos Domaines</Badge>
          <TextReveal as="h1" className="text-5xl md:text-7xl font-heading font-extrabold text-white mb-6 max-w-3xl">
            Une expertise multi-secteurs
          </TextReveal>
          <p className="text-xl text-slate-300 max-w-2xl leading-relaxed">
            Nous intervenons dans une large gamme de secteurs, avec une équipe dédiée
            et des certifications spécifiques à chaque domaine.
          </p>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {siteContent.sectors.map((s) => {
              const Icon = iconMap[s.slug] ?? Building2;
              const count = countMap[s.slug] ?? 0;
              return (
                <Link
                  key={s.slug}
                  href={`/secteurs/${s.slug}`}
                  className="group bg-white p-8 rounded-2xl border border-slate-200 hover:border-orange-500/30 shadow-md hover:shadow-2xl transition-all duration-500"
                >
                  <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-orange-500 group-hover:text-white transition-all text-orange-500">
                    <Icon className="w-7 h-7" />
                  </div>
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-orange-600 transition-colors">{s.title}</h3>
                    <span className="text-sm font-bold text-slate-400 bg-slate-50 px-3 py-1 rounded-full">{count}+</span>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">{s.description}</p>
                  <div className="mt-6 flex items-center text-sm font-bold text-orange-500 group-hover:gap-2 transition-all">
                    Voir les projets <ChevronRight className="w-4 h-4 ml-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </Container>
      </Section>
    </div>
  );
}
