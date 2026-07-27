import React from 'react';
import Container from '@/components/ui/Container';
import Badge from '@/components/ui/Badge';
import Section from '@/components/ui/Section';
import TextReveal from '@/components/interactive/TextReveal';
import Button from '@/components/ui/Button';
import { MapPin, Clock, Briefcase, ChevronRight, Users, Heart, Zap, GraduationCap } from 'lucide-react';
import { siteContent } from '@/lib/queries/site';

const benefitIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  'Mutuelle Santé': Heart,
  'Formation Continue': Zap,
  'Évolution': GraduationCap,
  'Équipe Solidaire': Users,
};

const jobDescMap: Record<string, string> = {
  'Chef de Projet Construction': "Superviser et coordonner des projets de construction d'envergure.",
  'Ingénieur Structure': 'Concevoir et dimensionner les structures de nos projets.',
  'Conducteur de Travaux': 'Assurer le suivi technique et financier des chantiers.',
  'Architecte Projet': 'Concevoir et développer les concepts architecturaux.',
  'Technicien Supérieur Génie Civil': "Réaliser des études techniques et des plans d'exécution.",
};

export const metadata = {
  title: 'Carrières | Le Prince Egyptien',
  description: "Rejoignez l'équipe Le Prince Egyptien et participez à des projets d'exception dans la construction au Maroc.",
};

export default function CareersPage() {
  return (
    <div className="min-h-screen">
      <section className="relative pt-40 pb-28 px-6 overflow-hidden bg-slate-900">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,168,83,0.06),transparent_50%)]" />
        <Container className="relative z-10">
          <Badge variant="accent" className="mb-6">Rejoignez-nous</Badge>
          <TextReveal as="h1" className="text-5xl md:text-7xl font-heading font-extrabold text-white mb-6 max-w-3xl">
            Construisez votre carrière avec nous
          </TextReveal>
          <p className="text-xl text-slate-300 max-w-2xl leading-relaxed">
            Rejoignez une équipe passionnée où le talent, l&apos;ambition et l&apos;expertise sont
            reconnus et récompensés.
          </p>
        </Container>
      </section>

      <Section>
        <Container>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-slate-900 mb-4">Pourquoi nous rejoindre ?</h2>
            <p className="text-slate-600 text-lg">Nous offrons bien plus qu&apos;un emploi : une véritable aventure professionnelle.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {siteContent.benefits.map((b) => {
              const Icon = benefitIconMap[b.title] ?? Heart;
              return (
                <div key={b.title} className="text-center p-6">
                  <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-orange-500" />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-2">{b.title}</h3>
                  <p className="text-sm text-slate-600">{b.description}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </Section>

      <Section className="bg-white">
        <Container>
          <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-slate-900 mb-4">Offres d&apos;emploi</h2>
          <p className="text-slate-600 mb-12">Découvrez nos postes à pourvoir et candidatez dès maintenant.</p>

          <div className="space-y-4">
            {siteContent.jobs.map((job) => (
              <div
                key={job.title}
                className="group bg-slate-50 p-6 md:p-8 rounded-2xl border border-slate-200 hover:border-orange-500/30 hover:shadow-xl transition-all cursor-pointer"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-orange-600 transition-colors mb-3">{job.title}</h3>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500">
                      <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4 text-orange-500" /> {job.location}</span>
                      <span className="flex items-center gap-1.5"><Briefcase className="w-4 h-4 text-orange-500" /> {job.type}</span>
                      <span className="flex items-center gap-1.5"><Clock className="w-4 h-4 text-orange-500" /> {job.experience}</span>
                    </div>
                    <p className="text-sm text-slate-600 mt-3">{jobDescMap[job.title] ?? ''}</p>
                  </div>
                  <Button variant="outline" size="sm">
                    Postuler <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 p-8 bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl text-center">
            <h3 className="text-2xl font-bold text-white mb-3">Vous ne trouvez pas votre poste ?</h3>
            <p className="text-slate-300 mb-6">Nous sommes toujours à la recherche de talents. Envoyez-nous une candidature spontanée.</p>
            <Button href="/contact" variant="primary">
              Candidature spontanée
            </Button>
          </div>
        </Container>
      </Section>
    </div>
  );
}
