import React from 'react';
import Image from 'next/image';
import Container from '@/components/ui/Container';
import Badge from '@/components/ui/Badge';
import Section from '@/components/ui/Section';
import AnimatedCounter from '@/components/interactive/AnimatedCounter';
import TextReveal from '@/components/interactive/TextReveal';
import { CheckCircle2, Trophy, Users, Building2, Leaf, Award } from 'lucide-react';
import Button from '@/components/ui/Button';
import { siteContent } from '@/lib/queries/site';

const statIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  "Ans d'expérience": Trophy,
  'Projets réalisés': Building2,
  Collaborateurs: Users,
  'Satisfaction client': CheckCircle2,
};

const valueIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Excellence: Award,
  Innovation: Leaf,
  Intégrité: CheckCircle2,
  Durabilité: Leaf,
};

export const metadata = {
  title: 'À Propos | Le Prince Egyptien',
  description: "Découvrez l'histoire, les valeurs et l'équipe de Le Prince Egyptien, leader dans la construction au Maroc.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <section className="relative pt-40 pb-28 px-6 overflow-hidden bg-slate-900">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(212,168,83,0.08),transparent_50%)]" />
        <Container className="relative z-10">
          <div className="mb-10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logo.svg"
              alt="Le Prince Egyptien — Logo"
              className="mx-auto max-w-xs md:max-w-sm w-full drop-shadow-2xl"
            />
          </div>
          <Badge variant="accent" className="mb-6">Qui sommes-nous</Badge>
          <TextReveal
            as="h1"
            className="text-5xl md:text-7xl font-heading font-extrabold text-white mb-6 max-w-3xl"
          >
            L&apos;ingénierie au service de votre vision
          </TextReveal>
          <p className="text-xl text-slate-300 max-w-2xl leading-relaxed">
            Depuis plus de 20 ans, Le Prince Egyptien façonne le paysage marocain avec
            des projets d&apos;exception qui allient innovation technique et excellence architecturale.
          </p>
        </Container>
      </section>

      <Section className="bg-slate-900 -mt-1 border-t border-slate-800">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {siteContent.stats.map((stat) => {
              const Icon = statIconMap[stat.label] ?? Trophy;
              return (
                <div key={stat.label} className="text-center">
                  <Icon className="w-8 h-8 text-orange-500 mx-auto mb-4" />
                  <div className="text-4xl md:text-5xl font-extrabold text-white font-heading mb-2">
                    <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-sm font-bold text-slate-400 uppercase tracking-wider">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <Image src="/images/modern_villa.png" alt="Le Prince Egyptien" fill className="object-cover" />
            </div>
            <div>
              <Badge variant="outline" className="mb-4">Notre Histoire</Badge>
              <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-slate-900 mb-6">
                Une expertise née de la passion
              </h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>Fondé en 2004, Le Prince Egyptien est né d&apos;une vision claire : devenir le partenaire de référence dans le secteur de la construction au Maroc et en Afrique.</p>
                <p>Ce qui a commencé comme une petite entreprise de rénovation s&apos;est transformé en un groupe multi-spécialiste employant plus de 120 collaborateurs, avec un portfolio de plus de 350 projets livrés.</p>
                <p>Aujourd&apos;hui, nous sommes reconnus pour notre expertise dans les projets complexes, notre capacité à innover et notre engagement indéfectible envers la qualité.</p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="bg-white">
        <Container>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge variant="accent" className="mb-4">Nos Valeurs</Badge>
            <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-slate-900 mb-4">
              Ce qui nous définit
            </h2>
            <p className="text-slate-600 text-lg">Des principes qui guident chaque projet, chaque décision, chaque interaction.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {siteContent.values.map((v) => {
              const Icon = valueIconMap[v.title] ?? Award;
              return (
                <div key={v.title} className="bg-slate-50 p-8 rounded-2xl border border-slate-200 hover:border-orange-500/30 hover:shadow-xl transition-all group">
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-6 group-hover:bg-orange-500 group-hover:text-white transition-all text-orange-500 shadow-sm">
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{v.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{v.description}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </Section>

      <Section className="bg-slate-900">
        <Container className="text-center">
          <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white mb-6">
            Prêt à construire l&apos;avenir ?
          </h2>
          <p className="text-lg text-slate-300 mb-10 max-w-2xl mx-auto">
            Parlez-nous de votre projet. Notre équipe est prête à relever tous les défis.
          </p>
          <Button href="/contact" variant="primary" size="lg">
            Demander un devis
          </Button>
        </Container>
      </Section>
    </div>
  );
}
