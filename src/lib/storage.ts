const FALLBACK_IMAGE = '/images/modern_villa.png';

export function getStorageUrl(storagePath: string | null | undefined): string {
  if (!storagePath) return FALLBACK_IMAGE;

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!supabaseUrl) return FALLBACK_IMAGE;

  const bucket = process.env.NEXT_PUBLIC_SUPABASE_BUCKET || 'BoardCDN';
  return `${supabaseUrl}/storage/v1/object/public/${bucket}/${storagePath}`;
}

export function getProjectImageUrl(
  media: { storage_path: string | null; is_cover?: boolean }[] | null | undefined,
  fallback = FALLBACK_IMAGE,
): string {
  const cover = media?.find((m) => m.is_cover)?.storage_path;
  if (cover) return getStorageUrl(cover);
  const first = media?.[0]?.storage_path;
  if (first) return getStorageUrl(first);
  return fallback;
}
