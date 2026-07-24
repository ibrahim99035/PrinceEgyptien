import { createServerSupabaseClient } from '@/lib/supabase/server';
import type { Project, ProjectMedia, ProjectStat, ProjectTimelinePhase } from '@/lib/types';

export async function getPublishedProjects(options?: {
  category?: string;
  search?: string;
  sort?: string;
  limit?: number;
  featured?: boolean;
}) {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return [];

  let query = supabase
    .from('projects')
    .select('*, category:project_categories(*), cover_image:cover_image_id(*)')
    .eq('status', 'published')
    .order(options?.sort === 'alpha' ? 'title' : options?.sort === 'featured' ? 'is_featured' : 'published_at', { ascending: false });

  if (options?.featured) {
    query = query.eq('is_featured', true);
  }

  if (options?.category && options.category !== 'all') {
    query = query.eq('category_id', options.category);
  }

  if (options?.search) {
    query = query.textSearch('title', options.search, { config: 'french' });
  }

  if (options?.limit) {
    query = query.limit(options.limit);
  }

  const { data, error } = await query;

  if (error) {
    console.error('Error fetching projects:', error);
    return [];
  }

  return data as unknown as Project[];
}

export async function getProjectBySlug(slug: string) {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return null;

  const { data: project, error } = await supabase
    .from('projects')
    .select('*, category:project_categories(*)')
    .eq('slug', slug)
    .eq('status', 'published')
    .single();

  if (error || !project) return null;

  const [media, stats, timeline, related] = await Promise.all([
    supabase
      .from('project_media')
      .select('*')
      .eq('project_id', project.id)
      .order('sort_order'),
    supabase
      .from('project_stats')
      .select('*')
      .eq('project_id', project.id)
      .order('sort_order'),
    supabase
      .from('project_timeline_phases')
      .select('*')
      .eq('project_id', project.id)
      .order('phase_order'),
    supabase
      .from('project_related')
      .select('related_project_id')
      .eq('project_id', project.id),
  ]);

  return {
    ...project,
    media: media.data as unknown as ProjectMedia[],
    stats: stats.data as unknown as ProjectStat[],
    timeline: timeline.data as unknown as ProjectTimelinePhase[],
    relatedIds: related.data?.map((r) => r.related_project_id) || [],
  } as unknown as Project & {
    media: ProjectMedia[];
    stats: ProjectStat[];
    timeline: ProjectTimelinePhase[];
    relatedIds: string[];
  };
}

export async function getRelatedProjects(ids: string[]) {
  if (!ids.length) return [];

  const supabase = await createServerSupabaseClient();
  if (!supabase) return [];

  const { data } = await supabase
    .from('projects')
    .select('id, slug, title, category:project_categories(*), cover_image:project_media(*)')
    .in('id', ids)
    .eq('status', 'published');

  return (data as unknown as Project[]) || [];
}

export async function incrementViewCount(slug: string) {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return;

  await supabase.rpc('increment_view_count', { project_slug: slug });
}

export async function getAdminProjects() {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return [];

  const { data } = await supabase
    .from('projects')
    .select('*, category:project_categories(*)')
    .order('updated_at', { ascending: false });

  return (data as unknown as Project[]) || [];
}

export async function getProjectStats() {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return { published: 0, draft: 0, totalViews: 0 };
  }

  const { count: published } = await supabase
    .from('projects')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'published');

  const { count: draft } = await supabase
    .from('projects')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'draft');

  const { data: viewsData } = await supabase
    .from('projects')
    .select('view_count');

  const totalViews = viewsData?.reduce((sum, p) => sum + (p.view_count || 0), 0) || 0;

  return {
    published: published || 0,
    draft: draft || 0,
    totalViews,
  };
}
