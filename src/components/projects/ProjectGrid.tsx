import { getPublishedProjects } from '@/lib/queries/projects';
import { getStorageUrl } from '@/lib/storage';
import ProjectCard from './ProjectCard';

interface ProjectGridProps {
  category?: string;
  search?: string;
  sort?: string;
  featured?: boolean;
  limit?: number;
}

export default async function ProjectGrid({
  category,
  search,
  sort,
  featured,
  limit,
}: ProjectGridProps = {}) {
  const projects = await getPublishedProjects({ category, search, sort, limit, featured });

  if (!projects.length) {
    return (
      <div className="text-center py-20">
        <p className="text-slate-500 text-lg mb-4">Aucun projet trouvé</p>
        <p className="text-slate-400 text-sm">Essayez de modifier vos filtres de recherche</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
      {projects.map((project, idx) => (
        <ProjectCard
          key={project.id}
          project={{
            id: project.id,
            slug: project.slug,
            title: project.title,
            category: project.category?.label_fr || 'Non classé',
            location: [project.location_city, project.location_country]
              .filter(Boolean)
              .join(', '),
            year: project.completion_year || new Date().getFullYear(),
            imageUrl: getStorageUrl(project.cover_image?.storage_path),
            scopeSummary: project.scope_summary || '',
          }}
          index={idx}
        />
      ))}
    </div>
  );
}
