import React from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import Container from '@/components/ui/Container';
import Badge from '@/components/ui/Badge';
import SafeImage from '@/components/ui/SafeImage';
import StatsCounter from '@/components/projects/StatsCounter';
import StickySubNav from '@/components/projects/StickySubNav';
import InteractiveGallery from '@/components/projects/InteractiveGallery';
import ProjectTimeline from '@/components/projects/ProjectTimeline';
import ProjectMap from '@/components/projects/ProjectMap';
import RelatedProjectsCarousel from '@/components/projects/RelatedProjectsCarousel';
import BeforeAfterSlider from '@/components/projects/BeforeAfterSlider';
import Button from '@/components/ui/Button';
import { getProjectBySlug, getRelatedProjects } from '@/lib/queries/projects';
import { getStorageUrl, getProjectImageUrl } from '@/lib/storage';
import { MapPin, Calendar, Share2, ArrowUpRight, ChevronRight } from 'lucide-react';
import { notFound } from 'next/navigation';
import ProjectSchema from '@/components/seo/ProjectSchema';

export const generateMetadata = async ({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> => {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: 'Projet non trouvé' };

  const coverMedia = project.media?.find((m) => m.is_cover) || project.media?.[0];
  const ogImage = coverMedia ? getStorageUrl(coverMedia.storage_path) : undefined;

  return {
    title: project.meta_title || `${project.title}`,
    description: project.meta_description || project.scope_summary || '',
    openGraph: {
      title: project.meta_title || `${project.title}`,
      description: project.meta_description || project.scope_summary || '',
      images: ogImage ? [{ url: ogImage, width: 1200, height: 630 }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: project.meta_title || `${project.title}`,
      description: project.meta_description || project.scope_summary || '',
      images: ogImage ? [ogImage] : undefined,
    },
  };
};

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) notFound();

  const relatedProjects = await getRelatedProjects(project.relatedIds);

  const coverImage = getProjectImageUrl(project.media);

  const galleryMedia = (project.media || []).map((m) => ({
    id: m.id,
    src: getStorageUrl(m.storage_path),
    alt: m.alt_text_fr || project.title,
    width: m.width || 1200,
    height: m.height || 800,
    isCover: m.is_cover,
  }));

  const timelinePhases = (project.timeline || []).map((t) => ({
    id: t.id,
    label: t.phase_label_fr,
    order: t.phase_order,
    startDate: t.start_date || undefined,
    endDate: t.end_date || undefined,
    description: t.description_fr || undefined,
  }));

  const stats = (project.stats || []).map((s) => ({
    id: parseInt(s.id.replace(/-/g, '').slice(0, 8), 16) || Math.random(),
    label: s.label_fr,
    value: s.value,
    unit: s.unit || '',
    icon: s.icon || 'CheckCircle2',
  }));

  const beforeAfter = project.media?.filter((m) => m.media_type === 'before_after_pair');

  return (
    <>
      <ProjectSchema project={project} />
      <div className="bg-slate-50 text-slate-900 min-h-screen selection:bg-orange-500/30">
      {/* Hero */}
      <section className="relative h-[90vh] min-h-[700px] w-full flex flex-col justify-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <SafeImage
            src={coverImage}
            alt={project.title}
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-slate-950/20" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/40 to-transparent" />
        </div>

        <Container className="relative z-10 pb-20">
          <Badge variant="accent" className="mb-6">
            {project.category?.label_fr || 'Non classé'}
          </Badge>
          <h1 className="text-5xl md:text-8xl font-heading font-extrabold tracking-tight mb-6 text-white drop-shadow-lg max-w-4xl">
            {project.title}
          </h1>
          <div className="flex flex-wrap items-center gap-6 text-lg text-slate-200 font-medium">
            {(project.location_city || project.location_country) && (
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-orange-500" />
                {[project.location_city, project.location_country].filter(Boolean).join(', ')}
              </div>
            )}
            {project.completion_year && (
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-orange-500" />
                {project.completion_year}
              </div>
            )}
          </div>
        </Container>
      </section>

      <StickySubNav />

      <Container className="pt-16">
        {/* Stats */}
        {stats.length > 0 && (
          <section id="apercu" className="mb-24 scroll-mt-32">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {stats.map((stat) => (
                <StatsCounter key={stat.id} stat={stat} />
              ))}
            </div>
          </section>
        )}

        {/* Content */}
        <section className="grid md:grid-cols-12 gap-12 md:gap-20 mb-24">
          <div className="md:col-span-7">
            <h2 className="text-3xl md:text-4xl font-heading font-extrabold mb-8 text-slate-900">
              À propos du projet
            </h2>
            <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
              {(project.scope_full || project.scope_summary)?.split('\n\n').map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              {!project.scope_full && !project.scope_summary && (
                <p>Les détails de ce projet seront bientôt disponibles.</p>
              )}
            </div>
          </div>

          <div className="md:col-span-5 space-y-8">
            <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-xl">
              <h3 className="text-xl font-bold mb-6 text-slate-900">Détails Techniques</h3>
              <dl className="space-y-6">
                {project.client_name && (
                  <>
                    <div>
                      <dt className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">Client</dt>
                      <dd className="font-bold text-slate-900">
                        {project.client_confidential ? 'Client confidentiel' : project.client_name}
                      </dd>
                    </div>
                    <div className="border-t border-slate-100" />
                  </>
                )}
                {project.surface_area_m2 && (
                  <>
                    <div className="pt-2">
                      <dt className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">Superficie</dt>
                      <dd className="font-bold text-slate-900">{project.surface_area_m2.toLocaleString('fr-FR')} m²</dd>
                    </div>
                    <div className="border-t border-slate-100" />
                  </>
                )}
                {project.budget_visible && project.budget_range && (
                  <>
                    <div className="pt-2">
                      <dt className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">Budget</dt>
                      <dd className="font-bold text-slate-900">{project.budget_range}</dd>
                    </div>
                    <div className="border-t border-slate-100" />
                  </>
                )}
                {project.duration_months && (
                  <div className="pt-2">
                    <dt className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">Durée</dt>
                    <dd className="font-bold text-slate-900">{project.duration_months} mois</dd>
                  </div>
                )}
              </dl>
              {project.materials_used?.length > 0 && (
                <>
                  <div className="border-t border-slate-100 pt-6 mt-6">
                    <dt className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-3">Matériaux</dt>
                    <dd className="flex flex-wrap gap-2">
                      {project.materials_used.map((m) => (
                        <span key={m} className="px-3 py-1.5 bg-slate-100 text-slate-700 font-semibold text-sm rounded-full border border-slate-200">
                          {m}
                        </span>
                      ))}
                    </dd>
                  </div>
                </>
              )}
              {project.equipment_used?.length > 0 && (
                <div className="border-t border-slate-100 pt-6 mt-6">
                  <dt className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-3">Équipements</dt>
                  <dd className="flex flex-wrap gap-2">
                    {project.equipment_used.map((e) => (
                      <span key={e} className="px-3 py-1.5 bg-slate-100 text-slate-700 font-semibold text-sm rounded-full border border-slate-200">
                        {e}
                      </span>
                    ))}
                  </dd>
                </div>
              )}
            </div>

            <div className="flex gap-3">
              <Button variant="primary" size="md" className="flex-1">
                <Share2 className="w-4 h-4 mr-2" />
                Partager
              </Button>
              <Button variant="outline" size="md">
                PDF <ArrowUpRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </section>

        {/* Challenges & Solutions */}
        {(project.challenges || project.solutions) && (
          <section id="details" className="mb-24 scroll-mt-32">
            <h2 className="text-3xl md:text-4xl font-heading font-extrabold mb-12 text-slate-900 text-center">
              Défis & Solutions
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {project.challenges && (
                <div className="bg-white p-8 md:p-10 rounded-2xl border border-slate-200 shadow-lg hover:shadow-xl transition-shadow group">
                  <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <span className="text-2xl font-bold text-red-500">!</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4">Défis</h3>
                  <p className="text-slate-600 leading-relaxed">{project.challenges}</p>
                </div>
              )}
              {project.solutions && (
                <div className="bg-white p-8 md:p-10 rounded-2xl border border-slate-200 shadow-lg hover:shadow-xl transition-shadow group">
                  <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <span className="text-2xl font-bold text-emerald-500">✓</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4">Solutions</h3>
                  <p className="text-slate-600 leading-relaxed">{project.solutions}</p>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Before/After */}
        {beforeAfter && beforeAfter.length >= 2 && (
          <section className="mb-24">
            <h2 className="text-3xl md:text-4xl font-heading font-extrabold mb-8 text-slate-900">
              Avant / Après
            </h2>
            <BeforeAfterSlider
              beforeImage={getStorageUrl(beforeAfter[0].storage_path)}
              afterImage={getStorageUrl(beforeAfter[1].storage_path)}
            />
          </section>
        )}

        {/* Gallery */}
        {galleryMedia.length > 0 && (
          <section id="galerie" className="mb-24 scroll-mt-32">
            <h2 className="text-3xl md:text-4xl font-heading font-extrabold mb-8 text-slate-900">
              Galerie
            </h2>
            <InteractiveGallery media={galleryMedia} />
          </section>
        )}

        {/* Timeline */}
        {timelinePhases.length > 0 && (
          <section id="chronologie" className="mb-24 scroll-mt-32">
            <h2 className="text-3xl md:text-4xl font-heading font-extrabold mb-8 text-slate-900">
              Chronologie du projet
            </h2>
            <ProjectTimeline phases={timelinePhases} />
          </section>
        )}

        {/* Map */}
        {project.latitude && project.longitude && (
          <section className="mb-24">
            <h2 className="text-3xl md:text-4xl font-heading font-extrabold mb-8 text-slate-900">
              Localisation
            </h2>
            <ProjectMap
              latitude={project.latitude}
              longitude={project.longitude}
              title={project.title}
              city={project.location_city || undefined}
              country={project.location_country || undefined}
            />
          </section>
        )}

        {/* Outcome */}
        {project.outcome && (
          <section className="mb-24">
            <div className="bg-gradient-to-br from-slate-950 to-slate-900 p-10 md:p-16 rounded-3xl text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,168,83,0.08),transparent_60%)]" />
              <div className="relative z-10 max-w-3xl mx-auto">
                <Badge variant="accent" className="mb-6">Résultat</Badge>
                <blockquote className="text-2xl md:text-3xl font-heading font-bold text-white leading-relaxed mb-8">
                  &ldquo;{project.outcome}&rdquo;
                </blockquote>
                <div className="flex items-center justify-center gap-4 text-slate-400">
                  <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full flex items-center justify-center font-bold text-white text-sm">
                    PE
                  </div>
                  <div className="text-left">
                    <p className="text-white font-bold text-sm">Le Prince Egyptien</p>
                    <p className="text-xs">Direction des Projets</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Related */}
        {relatedProjects.length > 0 && (
          <section id="similaires" className="mb-24 scroll-mt-32">
            <div className="flex items-end justify-between mb-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-slate-900">
                  Projets similaires
                </h2>
                <p className="text-slate-500 mt-2">Découvrez d&apos;autres réalisations d&apos;exception</p>
              </div>
              <Button href="/realisations" variant="ghost" size="sm">
                Voir tout <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
            <RelatedProjectsCarousel
              projects={relatedProjects.map((rp) => ({
                slug: rp.slug,
                title: rp.title,
                category: rp.category?.label_fr || '',
                imageUrl: '/images/modern_villa.png',
              }))}
            />
          </section>
        )}

        {/* CTA */}
        <section className="mb-24">
          <div className="relative bg-gradient-to-r from-orange-500 to-amber-500 p-10 md:p-16 rounded-3xl overflow-hidden text-center">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-30" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-heading font-extrabold text-slate-900 mb-6">
                Un projet similaire en tête ?
              </h2>
              <p className="text-xl text-slate-900/80 mb-10 max-w-2xl mx-auto font-medium">
                Notre équipe d&apos;experts est prête à transformer votre vision en réalité.
                Demandez un devis gratuit et personnalisé.
              </p>
              <Button
                href="/contact"
                variant="primary"
                size="lg"
                className="bg-slate-950 hover:bg-slate-900 text-white shadow-xl"
              >
                Demander un devis
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>
        </section>
      </Container>
    </div>
    </>
  );
}
