import React from 'react';
import type { Metadata } from 'next';
import Container from '@/components/ui/Container';
import Badge from '@/components/ui/Badge';
import Section from '@/components/ui/Section';
import TextReveal from '@/components/interactive/TextReveal';
import Button from '@/components/ui/Button';
import { getActivePricedServices, getPricedServiceCategories } from '@/lib/queries/priced-services';
import { CheckCircle, ChevronRight, TrendingUp } from 'lucide-react';
import ServiceSchema from '@/components/seo/ServiceSchema';

export const metadata: Metadata = {
  title: 'Nos Prestations & Tarifs | Le Prince Egyptien',
  description: 'Découvrez nos prestations de construction avec prix indicatifs. Devis gratuit et personnalisé.',
  openGraph: {
    title: 'Prestations & Tarifs | Le Prince Egyptien',
    description: 'Découvrez nos prestations de construction avec prix indicatifs. Devis gratuit.',
  },
};

export default async function PrestationsPage() {
  const [services, categories] = await Promise.all([
    getActivePricedServices(),
    getPricedServiceCategories(),
  ]);

  const grouped = categories.reduce<Record<string, typeof services>>((acc, cat) => {
    acc[cat] = services.filter((s) => s.category === cat);
    return acc;
  }, {});

  const formatPrice = (price: number) =>
    price.toLocaleString('fr-FR');

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://princeegyptien.ma';

  return (
    <>
      {services.map((s) => (
        <ServiceSchema
          key={s.id}
          name={s.title_fr}
          description={s.description_fr || ''}
          url={`${siteUrl}/prestations#${s.slug}`}
          price={s.price}
          priceUnit={s.price_unit}
          category={s.category || undefined}
        />
      ))}
      <div className="min-h-screen">
      <section className="relative pt-40 pb-28 px-6 overflow-hidden bg-slate-900">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(212,168,83,0.08),transparent_50%)]" />
        <Container className="relative z-10">
          <Badge variant="accent" className="mb-6">Nos Tarifs</Badge>
          <TextReveal as="h1" className="text-5xl md:text-7xl font-heading font-extrabold text-white mb-6 max-w-3xl">
            Prestations & Prix Indicatifs
          </TextReveal>
          <p className="text-xl text-slate-300 max-w-2xl leading-relaxed">
            Des solutions transparentes et adaptées à chaque budget. Demandez un devis personnalisé pour votre projet.
          </p>
        </Container>
      </section>

      <Section>
        <Container>
          {categories.map((category) => {
            const catServices = grouped[category];
            if (!catServices?.length) return null;
            return (
              <div key={category} className="mb-16 last:mb-0">
                <h2 className="text-2xl md:text-3xl font-heading font-extrabold text-slate-900 mb-8">
                  {category}
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {catServices.map((service) => (
                    <div
                      key={service.id}
                      className="bg-white rounded-2xl border border-slate-200 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col group"
                    >
                      <div className="p-8 flex-1">
                        <div className="flex items-start justify-between mb-4">
                          <h3 className="text-xl font-bold text-slate-900 group-hover:text-orange-600 transition-colors">
                            {service.title_fr}
                          </h3>
                          {service.is_featured && (
                            <span className="shrink-0 ml-2 px-2.5 py-1 bg-orange-100 text-orange-700 text-xs font-bold rounded-full flex items-center gap-1">
                              <TrendingUp className="w-3 h-3" />
                              Populaire
                            </span>
                          )}
                        </div>
                        {service.description_fr && (
                          <p className="text-slate-600 text-sm leading-relaxed mb-6">
                            {service.description_fr}
                          </p>
                        )}
                        {service.features.length > 0 && (
                          <ul className="space-y-2 mb-6">
                            {service.features.map((f) => (
                              <li key={f} className="flex items-start gap-2 text-sm text-slate-500">
                                <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                                {f}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                      <div className="px-8 pb-8">
                        <div className="flex items-baseline gap-1 mb-4">
                          <span className="text-3xl font-extrabold text-slate-900">
                            {formatPrice(service.price)}
                          </span>
                          <span className="text-sm font-bold text-slate-500">
                            {service.price_unit}
                          </span>
                          {service.price_per !== 'unité' && (
                            <span className="text-sm text-slate-400">
                              /{service.price_per}
                            </span>
                          )}
                        </div>
                        <Button href="/contact" variant="primary" size="sm" className="w-full">
                          Demander un devis
                          <ChevronRight className="w-4 h-4 ml-1" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}

          {services.length === 0 && (
            <div className="text-center py-20">
              <p className="text-slate-500 text-lg">Aucune prestation disponible pour le moment.</p>
              <p className="text-slate-400 text-sm mt-2">Contactez-nous pour un devis personnalisé.</p>
            </div>
          )}
        </Container>
      </Section>

      <Section className="bg-slate-900">
        <Container className="text-center">
          <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-white mb-6">
            Vous ne trouvez pas ce que vous cherchez ?
          </h2>
          <p className="text-lg text-slate-300 mb-10 max-w-2xl mx-auto">
            Chaque projet est unique. Contactez-nous pour une étude personnalisée et un devis gratuit.
          </p>
          <Button href="/contact" variant="primary" size="lg">
            Demander un devis
          </Button>
        </Container>
      </Section>
    </div>
    </>
  );
}
