-- Fix RLS: FOR ALL with USING only covers SELECT/DELETE, not INSERT/UPDATE
-- Drop and recreate with proper USING + WITH CHECK

DROP POLICY IF EXISTS "Admin all access categories" ON public.project_categories;
DROP POLICY IF EXISTS "Admin all access projects" ON public.projects;
DROP POLICY IF EXISTS "Admin all access media" ON public.project_media;
DROP POLICY IF EXISTS "Admin all access timeline" ON public.project_timeline_phases;
DROP POLICY IF EXISTS "Admin all access stats" ON public.project_stats;
DROP POLICY IF EXISTS "Admin all access related" ON public.project_related;

CREATE POLICY "Admin all access categories" ON public.project_categories
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Admin all access projects" ON public.projects
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Admin all access media" ON public.project_media
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Admin all access timeline" ON public.project_timeline_phases
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Admin all access stats" ON public.project_stats
  FOR ALL TO authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Admin all access related" ON public.project_related
  FOR ALL TO authenticated USING (true) WITH CHECK (true);
