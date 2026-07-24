-- Migration: Init Projects Module
-- Creates tables and RLS for Projects

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. project_categories
CREATE TABLE public.project_categories (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  slug text UNIQUE NOT NULL,
  label_fr text NOT NULL,
  icon text,
  sort_order int DEFAULT 0
);

-- 2. projects
CREATE TYPE project_status AS ENUM ('draft', 'published', 'archived');

CREATE TABLE public.projects (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  slug text UNIQUE NOT NULL,
  title text NOT NULL,
  subtitle text,
  category_id uuid REFERENCES public.project_categories(id) ON DELETE SET NULL,
  status project_status DEFAULT 'draft',
  is_featured boolean DEFAULT false,
  location_city text,
  location_country text,
  latitude numeric,
  longitude numeric,
  client_name text,
  client_confidential boolean DEFAULT false,
  completion_year int,
  duration_months int,
  budget_range text,
  budget_visible boolean DEFAULT false,
  surface_area_m2 numeric,
  scope_summary text,
  scope_full text,
  challenges text,
  solutions text,
  materials_used text[],
  equipment_used text[],
  outcome text,
  view_count int DEFAULT 0,
  sort_order int DEFAULT 0,
  meta_title text,
  meta_description text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  published_at timestamptz
);

-- 3. project_media
CREATE TYPE media_type AS ENUM ('image', 'video', 'document', 'before_after_pair');

CREATE TABLE public.project_media (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  project_id uuid REFERENCES public.projects(id) ON DELETE CASCADE,
  storage_path text NOT NULL,
  media_type media_type NOT NULL,
  alt_text_fr text,
  caption_fr text,
  is_cover boolean DEFAULT false,
  sort_order int DEFAULT 0,
  width int,
  height int,
  blur_data_url text,
  linked_before_id uuid REFERENCES public.project_media(id) ON DELETE SET NULL
);

-- Alter projects to add cover and og image references now that project_media exists
ALTER TABLE public.projects
  ADD COLUMN cover_image_id uuid REFERENCES public.project_media(id) ON DELETE SET NULL,
  ADD COLUMN og_image_id uuid REFERENCES public.project_media(id) ON DELETE SET NULL;

-- 4. project_timeline_phases
CREATE TABLE public.project_timeline_phases (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  project_id uuid REFERENCES public.projects(id) ON DELETE CASCADE,
  phase_label_fr text NOT NULL,
  phase_order int DEFAULT 0,
  start_date date,
  end_date date,
  description_fr text
);

-- 5. project_stats
CREATE TABLE public.project_stats (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  project_id uuid REFERENCES public.projects(id) ON DELETE CASCADE,
  label_fr text NOT NULL,
  value numeric NOT NULL,
  unit text,
  icon text,
  sort_order int DEFAULT 0
);

-- 6. project_related
CREATE TABLE public.project_related (
  project_id uuid REFERENCES public.projects(id) ON DELETE CASCADE,
  related_project_id uuid REFERENCES public.projects(id) ON DELETE CASCADE,
  PRIMARY KEY (project_id, related_project_id)
);

-- Update Trigger for updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
   NEW.updated_at = now();
   RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_projects_updated_at
BEFORE UPDATE ON public.projects
FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

-- RLS setup
ALTER TABLE public.project_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_media ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_timeline_phases ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_stats ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_related ENABLE ROW LEVEL SECURITY;

-- Public READ for published data
CREATE POLICY "Public read access for project_categories" ON public.project_categories FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Public read access for published projects" ON public.projects FOR SELECT TO anon, authenticated USING (status = 'published');
CREATE POLICY "Public read access for published project media" ON public.project_media FOR SELECT TO anon, authenticated USING (EXISTS (SELECT 1 FROM public.projects p WHERE p.id = project_media.project_id AND p.status = 'published'));
CREATE POLICY "Public read access for timeline" ON public.project_timeline_phases FOR SELECT TO anon, authenticated USING (EXISTS (SELECT 1 FROM public.projects p WHERE p.id = project_timeline_phases.project_id AND p.status = 'published'));
CREATE POLICY "Public read access for stats" ON public.project_stats FOR SELECT TO anon, authenticated USING (EXISTS (SELECT 1 FROM public.projects p WHERE p.id = project_stats.project_id AND p.status = 'published'));
CREATE POLICY "Public read access for related" ON public.project_related FOR SELECT TO anon, authenticated USING (EXISTS (SELECT 1 FROM public.projects p WHERE p.id = project_related.project_id AND p.status = 'published') AND EXISTS (SELECT 1 FROM public.projects p2 WHERE p2.id = project_related.related_project_id AND p2.status = 'published'));

-- Admin ALL access
-- (Assuming an is_admin() function or simply relying on authenticated user id if configured differently. Here using authenticated role as a placeholder for simpler setups, or checking a claim)
CREATE POLICY "Admin all access categories" ON public.project_categories FOR ALL TO authenticated USING (true);
CREATE POLICY "Admin all access projects" ON public.projects FOR ALL TO authenticated USING (true);
CREATE POLICY "Admin all access media" ON public.project_media FOR ALL TO authenticated USING (true);
CREATE POLICY "Admin all access timeline" ON public.project_timeline_phases FOR ALL TO authenticated USING (true);
CREATE POLICY "Admin all access stats" ON public.project_stats FOR ALL TO authenticated USING (true);
CREATE POLICY "Admin all access related" ON public.project_related FOR ALL TO authenticated USING (true);
