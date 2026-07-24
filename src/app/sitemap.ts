import type { MetadataRoute } from 'next';
import { siteContent } from '@/lib/queries/site';
import { createServiceRoleClient } from '@/lib/supabase/service-role';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://princeegyptien.ma';
  const today = new Date().toISOString();

  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: today, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/a-propos`, lastModified: today, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/services`, lastModified: today, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/prestations`, lastModified: today, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/secteurs`, lastModified: today, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/realisations`, lastModified: today, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/actualites`, lastModified: today, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/carrieres`, lastModified: today, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${baseUrl}/contact`, lastModified: today, changeFrequency: 'monthly', priority: 0.7 },
  ];

  // Dynamic service pages from siteContent
  const servicePages: MetadataRoute.Sitemap = siteContent.services.map((s) => ({
    url: `${baseUrl}/services/${s.slug}`,
    lastModified: today,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  // Dynamic sector pages from siteContent
  const sectorPages: MetadataRoute.Sitemap = siteContent.sectors.map((s) => ({
    url: `${baseUrl}/secteurs/${s.slug}`,
    lastModified: today,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  // Dynamic article pages from siteContent
  const articlePages: MetadataRoute.Sitemap = siteContent.articles.map((a) => ({
    url: `${baseUrl}/actualites/${a.slug}`,
    lastModified: new Date(a.date).toISOString(),
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  // Dynamic project pages from Supabase
  let projectPages: MetadataRoute.Sitemap = [];
  try {
    const supabase = createServiceRoleClient();
    if (supabase) {
      const { data } = await supabase
        .from('projects')
        .select('slug, updated_at')
        .eq('status', 'published');
      if (data) {
        projectPages = (data as { slug: string; updated_at: string | null }[]).map((p) => ({
          url: `${baseUrl}/realisations/${p.slug}`,
          lastModified: p.updated_at || today,
          changeFrequency: 'monthly' as const,
          priority: 0.8,
        }));
      }
    }
  } catch {
    // Gracefully degrade — Supabase may not be available during build
  }

  return [
    ...staticPages,
    ...servicePages,
    ...sectorPages,
    ...articlePages,
    ...projectPages,
  ];
}
