import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronRight, HardHat, Building2, Wrench, ShieldCheck, Leaf, Clock, Settings, Users, Trophy, CheckCircle, TrendingUp } from 'lucide-react';
import ProjectGrid from '@/components/projects/ProjectGrid';
import { getPublishedProjects } from '@/lib/queries/projects';
import { getActivePricedServices } from '@/lib/queries/priced-services';
import { siteContent } from '@/lib/queries/site';

export const metadata: Metadata = {
  title: "Construction d'Exception au Maroc | Le Prince Egyptien",
  description:
    "Leader en construction résidentielle, commerciale et industrielle au Maroc. Plus de 350 projets réalisés à Casablanca, Rabat, Marrakech. Devis gratuit.",
  openGraph: {
    title: "Le Prince Egyptien | Construction d'Exception au Maroc",
    description:
      "Leader en construction résidentielle, commerciale et industrielle au Maroc. Plus de 350 projets réalisés.",
  },
};

export default async function Home() {
  const featuredProjects = await getPublishedProjects({ featured: true, limit: 3 });
  const hasProjects = featuredProjects.length > 0;
  const pricedServices = await getActivePricedServices({ featured: true, limit: 3 });

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/commercial_tower.png"
            alt="Hero Background"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-slate-900/60 mix-blend-multiply" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-24 text-center">
          <h1 className="text-5xl md:text-7xl font-heading font-extrabold text-white mb-6 leading-tight drop-shadow-lg">
            Bâtissons l&apos;avenir <br className="hidden md:block" />
            <span className="gradient-text">avec excellence.</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-200 mb-10 max-w-3xl mx-auto font-light drop-shadow">
            Votre partenaire de confiance pour vos projets de construction.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/realisations" className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold rounded-xl transition-all hover:-translate-y-1 shadow-lg flex items-center justify-center gap-2">
              Découvrir nos projets
              <ChevronRight className="w-5 h-5" />
            </Link>
            <Link href="/contact" className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 font-bold rounded-xl transition-colors flex items-center justify-center">
              Demander un devis
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="bg-slate-950 py-12 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 grid grid-cols-2 md:grid-cols-5 gap-8 text-center divide-x divide-slate-800/50">
          {siteContent.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center">
              <span className="text-4xl font-extrabold text-white mb-2">{stat.value}{stat.suffix}</span>
              <span className="text-sm font-medium text-slate-400 uppercase tracking-wide">{stat.label}</span>
            </div>
          ))}
          <div className="hidden md:flex flex-col items-center">
            <span className="text-4xl font-extrabold text-white mb-2 flex items-center gap-2"><ShieldCheck className="w-8 h-8 text-orange-500" /> ISO 9001</span>
            <span className="text-sm font-medium text-slate-400 uppercase tracking-wide">Qualité certifiée</span>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 grid md:grid-cols-2 gap-16 items-center">
          <div className="relative aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
            <Image src="/images/modern_villa.png" alt="About Le Prince Egyptien" fill className="object-cover" />
          </div>
          <div>
            <h2 className="text-slate-500 font-bold tracking-wider uppercase text-sm mb-2">À Propos De Nous</h2>
            <h3 className="text-4xl font-heading font-extrabold text-slate-900 mb-6">
              L&apos;ingénierie au service de votre vision
            </h3>
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              Le Prince Egyptien est un leader reconnu dans le secteur de la construction.
              Nous combinons expertise technique, matériaux de pointe et un engagement indéfectible
              envers la qualité pour livrer des projets qui façonnent le paysage de demain.
            </p>
            <Link href="/a-propos" className="inline-flex items-center text-orange-500 font-bold hover:text-orange-600 transition-colors">
              En savoir plus <ChevronRight className="w-5 h-5 ml-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 bg-slate-100">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-slate-500 font-bold tracking-wider uppercase text-sm mb-2">Nos Expertises</h2>
            <h3 className="text-4xl font-heading font-extrabold text-slate-900">
              Des solutions complètes pour chaque phase de construction
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {siteContent.services.slice(0, 3).map((srv) => (
              <div key={srv.title} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-slate-200 group">
                <div className="w-14 h-14 bg-slate-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-orange-500 group-hover:text-white transition-colors text-orange-500">
                  <Building2 className="w-7 h-7" />
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3">{srv.title}</h4>
                <p className="text-slate-600 mb-6">{srv.description}</p>
                <Link href={`/services/${srv.slug}`} className="text-sm font-bold text-slate-900 flex items-center hover:text-orange-500 transition-colors">
                  Voir le service <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Priced Services */}
      {pricedServices.length > 0 && (
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div>
                <h2 className="text-orange-500 font-bold tracking-wider uppercase text-sm mb-2">Nos Tarifs</h2>
                <h3 className="text-4xl font-heading font-extrabold text-slate-900">
                  Prestations les plus demandées
                </h3>
              </div>
              <Link href="/prestations" className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl transition-all inline-block text-center">
                Voir toutes les prestations
              </Link>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {pricedServices.map((service) => (
                <div key={service.id} className="bg-slate-50 rounded-2xl border border-slate-200 hover:border-orange-500/30 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col group">
                  <div className="p-8 flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <h4 className="text-xl font-bold text-slate-900 group-hover:text-orange-600 transition-colors">
                        {service.title_fr}
                      </h4>
                      {service.is_featured && (
                        <TrendingUp className="w-5 h-5 text-orange-500 shrink-0 ml-2" />
                      )}
                    </div>
                    {service.description_fr && (
                      <p className="text-slate-600 text-sm leading-relaxed mb-6">
                        {service.description_fr}
                      </p>
                    )}
                    <ul className="space-y-2">
                      {service.features.slice(0, 3).map((f) => (
                        <li key={f} className="flex items-start gap-2 text-sm text-slate-500">
                          <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          {f}
                        </li>
                      ))}
                      {service.features.length > 3 && (
                        <li className="text-sm text-orange-500 font-bold">
                          +{service.features.length - 3} autres avantages
                        </li>
                      )}
                    </ul>
                  </div>
                  <div className="px-8 pb-8">
                    <div className="flex items-baseline gap-1 mb-4">
                      <span className="text-3xl font-extrabold text-slate-900">
                        {service.price.toLocaleString('fr-FR')}
                      </span>
                      <span className="text-sm font-bold text-slate-500">{service.price_unit}</span>
                      {service.price_per !== 'unité' && (
                        <span className="text-sm text-slate-400">/{service.price_per}</span>
                      )}
                    </div>
                    <Link
                      href={`/contact?service=${service.slug}`}
                      className="block w-full px-6 py-3 bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white font-bold rounded-xl transition-all text-center text-sm"
                    >
                      Demander un devis
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Projects */}
      {hasProjects && (
        <section className="py-24 bg-slate-950">
          <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div className="max-w-2xl">
                <h2 className="text-orange-500 font-bold tracking-wider uppercase text-sm mb-2">Notre Portfolio</h2>
                <h3 className="text-4xl font-heading font-extrabold text-white">
                  Projets Récents
                </h3>
              </div>
              <Link href="/realisations" className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl transition-colors inline-block text-center border border-white/20">
                Voir tous les projets
              </Link>
            </div>
            <ProjectGrid featured limit={3} />
          </div>
        </section>
      )}

      {/* Why Choose Us */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-heading font-extrabold text-slate-900">Pourquoi nous choisir ?</h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { title: 'Respect des délais', icon: Clock },
              { title: 'Expertise technique', icon: Settings },
              { title: 'Sécurité', icon: ShieldCheck },
              { title: 'Développement durable', icon: Leaf },
            ].map((item) => (
              <div key={item.title} className="flex flex-col items-center">
                <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-6">
                  <item.icon className="w-8 h-8 text-slate-700" />
                </div>
                <h4 className="font-bold text-slate-900">{item.title}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Working Process */}
      <section className="py-24 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="text-center mb-16">
            <h2 className="text-slate-500 font-bold tracking-wider uppercase text-sm mb-2">Notre Méthode</h2>
            <h3 className="text-4xl font-heading font-extrabold text-slate-900">Processus de travail</h3>
          </div>
          <div className="flex flex-col md:flex-row justify-between relative">
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-slate-200 -translate-y-1/2 z-0" />
            {[
              { num: '01', title: 'Étude' },
              { num: '02', title: 'Planification' },
              { num: '03', title: 'Construction' },
              { num: '04', title: 'Livraison' },
            ].map((step) => (
              <div key={step.num} className="relative z-10 flex flex-col items-center bg-white px-8 py-4 mb-8 md:mb-0">
                <span className="text-5xl font-extrabold text-orange-500 mb-4">{step.num}</span>
                <span className="font-bold text-slate-900 text-lg">{step.title}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-to-r from-orange-500 to-amber-500 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-heading font-extrabold text-slate-900 mb-6">
            Parlons de votre projet.
          </h2>
          <p className="text-xl text-slate-900/80 mb-10 font-medium">
            Notre équipe d&apos;experts est prête à transformer votre vision en réalité.
          </p>
          <Link href="/contact" className="px-8 py-4 bg-slate-950 hover:bg-slate-900 text-white font-bold rounded-xl transition-transform hover:-translate-y-1 inline-block shadow-xl text-lg">
            Demander un devis
          </Link>
        </div>
      </section>
    </div>
  );
}
