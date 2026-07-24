export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string | null;
  category_id: string | null;
  status: 'draft' | 'published' | 'archived';
  is_featured: boolean;
  location_city: string | null;
  location_country: string | null;
  latitude: number | null;
  longitude: number | null;
  client_name: string | null;
  client_confidential: boolean;
  completion_year: number | null;
  duration_months: number | null;
  budget_range: string | null;
  budget_visible: boolean;
  surface_area_m2: number | null;
  scope_summary: string | null;
  scope_full: string | null;
  challenges: string | null;
  solutions: string | null;
  materials_used: string[];
  equipment_used: string[];
  outcome: string | null;
  view_count: number;
  sort_order: number;
  meta_title: string | null;
  meta_description: string | null;
  cover_image_id: string | null;
  og_image_id: string | null;
  created_at: string;
  updated_at: string;
  published_at: string | null;
  category?: ProjectCategory | null;
  cover_image?: ProjectMedia | null;
  stats?: ProjectStat[];
  timeline?: ProjectTimelinePhase[];
  media?: ProjectMedia[];
}

export interface ProjectCategory {
  id: string;
  slug: string;
  label_fr: string;
  icon: string | null;
  sort_order: number;
}

export interface ProjectMedia {
  id: string;
  project_id: string;
  storage_path: string;
  media_type: 'image' | 'video' | 'document' | 'before_after_pair';
  alt_text_fr: string | null;
  caption_fr: string | null;
  is_cover: boolean;
  sort_order: number;
  width: number | null;
  height: number | null;
  blur_data_url: string | null;
  linked_before_id: string | null;
}

export interface ProjectStat {
  id: string;
  project_id: string;
  label_fr: string;
  value: number;
  unit: string | null;
  icon: string | null;
  sort_order: number;
}

export interface ProjectTimelinePhase {
  id: string;
  project_id: string;
  phase_label_fr: string;
  phase_order: number;
  start_date: string | null;
  end_date: string | null;
  description_fr: string | null;
}

export interface PricedService {
  id: string;
  title_fr: string;
  slug: string;
  description_fr: string | null;
  price: number;
  price_unit: string;
  price_per: string;
  category: string | null;
  features: string[];
  is_featured: boolean;
  is_active: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface NavigationLink {
  href: string;
  label: string;
}
