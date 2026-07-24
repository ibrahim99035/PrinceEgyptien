import { createServerSupabaseClient } from '@/lib/supabase/server';
import type { PricedService } from '@/lib/types';

export async function getActivePricedServices(options?: {
  category?: string;
  featured?: boolean;
  limit?: number;
}) {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return [];

  let query = supabase
    .from('priced_services')
    .select('*')
    .eq('is_active', true)
    .order('sort_order');

  if (options?.featured) {
    query = query.eq('is_featured', true);
  }

  if (options?.category) {
    query = query.eq('category', options.category);
  }

  if (options?.limit) {
    query = query.limit(options.limit);
  }

  const { data, error } = await query;

  if (error) {
    console.error('Error fetching priced services:', error);
    return [];
  }

  return data as unknown as PricedService[];
}

export async function getPricedServiceBySlug(slug: string) {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from('priced_services')
    .select('*')
    .eq('slug', slug)
    .eq('is_active', true)
    .single();

  if (error || !data) return null;
  return data as unknown as PricedService;
}

export async function getAdminPricedServices() {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return [];

  const { data } = await supabase
    .from('priced_services')
    .select('*')
    .order('sort_order');

  return (data as unknown as PricedService[]) || [];
}

export async function getPricedServiceCategories() {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return [];

  const { data } = await supabase
    .from('priced_services')
    .select('category')
    .eq('is_active', true)
    .not('category', 'is', null);

  const categories = [...new Set(data?.map((d) => d.category).filter(Boolean))] as string[];
  return categories.sort();
}
