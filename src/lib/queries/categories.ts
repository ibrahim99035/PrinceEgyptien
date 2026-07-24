import { createServerSupabaseClient } from '@/lib/supabase/server';
import type { ProjectCategory } from '@/lib/types';

export async function getCategories() {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from('project_categories')
    .select('*')
    .order('sort_order');

  if (error) {
    console.error('Error fetching categories:', error);
    return [];
  }

  return data as unknown as ProjectCategory[];
}
