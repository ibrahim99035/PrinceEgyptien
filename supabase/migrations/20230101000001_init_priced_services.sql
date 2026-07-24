-- Migration: Init Priced Services Module
-- Creates table and RLS for priced service offerings

-- 1. priced_services
CREATE TABLE public.priced_services (
  id uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  title_fr text NOT NULL,
  slug text UNIQUE NOT NULL,
  description_fr text,
  price numeric NOT NULL DEFAULT 0,
  price_unit text DEFAULT 'DH',
  price_per text DEFAULT 'unité',
  category text,
  features text[] DEFAULT '{}',
  is_featured boolean DEFAULT false,
  is_active boolean DEFAULT true,
  sort_order int DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Update Trigger for updated_at
CREATE TRIGGER update_priced_services_updated_at
BEFORE UPDATE ON public.priced_services
FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

-- RLS
ALTER TABLE public.priced_services ENABLE ROW LEVEL SECURITY;

-- Public read for active services
CREATE POLICY "Public read access for priced_services" ON public.priced_services
  FOR SELECT TO anon, authenticated
  USING (is_active = true);

-- Admin all access
CREATE POLICY "Admin all access priced_services" ON public.priced_services
  FOR ALL TO authenticated
  USING (true) WITH CHECK (true);
