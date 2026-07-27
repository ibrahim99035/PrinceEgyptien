import React from 'react';
import Container from '@/components/ui/Container';
import Badge from '@/components/ui/Badge';
import Section from '@/components/ui/Section';
import TextReveal from '@/components/interactive/TextReveal';
import Button from '@/components/ui/Button';
import { Building2, Wrench, HardHat, ChevronRight, Leaf, PaintBucket } from 'lucide-react';
import { siteContent } from '@/lib/queries/site';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  'construction': Building2,
  'renovation': Wrench,
  'genie-civil': HardHat,
  'vrd-amenagement': HardHat,
  'construction-durable': Leaf,
  'finitions': PaintBucket,
};

const featuresMap: Record<string, string[]> = {
  'construction': ['Résidences de luxe', 'Immeubles de bureaux', 'Centres commerciaux', 'Usines et entrepôts'],
  'renovation': ['Rénovation complète', 'Mise aux normes', 'Restructuration', 'Rafraîchissement'],
  'genie-civil': ['Ponts et viaducs', 'Barrages', 'Fondations spéciales', 'Travaux de terrassement'],
  'vrd-amenagement': ['Voirie', "Réseaux d'eau", 'Assainissement', 'Aménagement paysager'],
  'construction-durable': ['HQE/BREEAM/LEED', 'Énergie solaire', 'Isolation performante', 'Matériaux éco-responsables'],
  'finitions': ['Menuiserie fine', 'Revêtements', 'Peinture décorative', 'Agencement intérieur'],
};

export const metadata = {
  title: 'Nos Services | Le Prince Egyptien',
  description: "Découvrez l'ensemble de nos services de construction, rénovation et génie civil au Maroc.",
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      <section className="relative pt-40 pb-28 px-6 overflow-hidden bg-slate-900">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(212,168,83,0.08),transparent_50%)]" />
        <Container className="relative z-10">
          <Badge variant="accent" className="mb-6">Notre Savoir-Faire</Badge>
          <TextReveal as="h1" className="text-5xl md:text-7xl font-heading font-extrabold text-white mb-6 max-w-3xl">
            Des solutions complètes pour chaque phase de construction
          </TextReveal>
          <p className="text-xl text-slate-300 max-w-2xl leading-relaxed">
            De la conception à la livraison, nous vous accompagnons à chaque étape avec
            une expertise technique irréprochable.
          </p>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {siteContent.services.map((service) => {
              const Icon = iconMap[service.slug] ?? Building2;
              const features = featuresMap[service.slug] ?? [];
              return (
                <div
                  key={service.slug}
                  className="group bg-white p-8 rounded-2xl border border-slate-200 hover:border-orange-500/30 shadow-md hover:shadow-2xl transition-all duration-500"
                >
                  <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-orange-500 group-hover:text-white transition-all text-orange-500">
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-orange-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 mb-6 leading-relaxed">{service.description}</p>
                  <ul className="space-y-2 mb-8">
                    {features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-slate-500">
                        <ChevronRight className="w-4 h-4 text-orange-500 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Button href={`/services/${service.slug}`} variant="ghost" size="sm">
                    En savoir plus <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              );
            })}
          </div>
        </Container>
      </Section>

      <Section className="bg-slate-900">
        <Container className="text-center">
          <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white mb-6">
            Vous avez un projet en tête ?
          </h2>
          <p className="text-lg text-slate-300 mb-10 max-w-2xl mx-auto">
            Discutons de vos besoins. Notre équipe vous propose une solution sur mesure.
          </p>
          <Button href="/contact" variant="primary" size="lg">
            Demander un devis
          </Button>
        </Container>
      </Section>
    </div>
  );
}
