import { getStorageUrl } from '@/lib/storage';
import type { Project, ProjectMedia } from '@/lib/types';

interface ProjectSchemaProps {
  project: Project & { media?: ProjectMedia[] };
}

export default function ProjectSchema({ project }: ProjectSchemaProps) {
  const coverMedia = project.media?.find((m) => m.is_cover) || project.media?.[0];
  const coverUrl = coverMedia ? getStorageUrl(coverMedia.storage_path) : undefined;

  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Project',
    name: project.title,
    description: project.scope_summary || project.scope_full || undefined,
    url: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://princeegyptien.ma'}/realisations/${project.slug}`,
    status: project.status === 'published' ? 'https://schema.org/Completed' : 'https://schema.org/Active',
  };

  if (coverUrl) {
    schema.image = coverUrl;
  }

  if (project.completion_year) {
    schema.endDate = `${project.completion_year}-01-01`;
  }

  if (project.location_city || project.location_country) {
    schema.location = {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        addressLocality: project.location_city || undefined,
        addressCountry: project.location_country || undefined,
      },
    };
  }

  if (project.client_name && !project.client_confidential) {
    schema.funder = {
      '@type': 'Organization',
      name: project.client_name,
    };
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
