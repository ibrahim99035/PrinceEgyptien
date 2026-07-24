const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

interface ServiceRoleClient {
  from: (table: string) => {
    select: (columns: string) => {
      eq: (col: string, val: string) => Promise<{ data: Record<string, unknown>[] | null }>;
    };
  };
}

export function createServiceRoleClient(): ServiceRoleClient | null {
  if (!supabaseUrl || !serviceRoleKey) return null;

  return {
    from: (table: string) => ({
      select: (_columns: string) => ({
        eq: async (col: string, val: string) => {
          try {
            const res = await fetch(
              `${supabaseUrl}/rest/v1/${table}?${col}=eq.${encodeURIComponent(val)}&select=${encodeURIComponent(_columns)}`,
              { headers: { apikey: serviceRoleKey, Authorization: `Bearer ${serviceRoleKey}` }, cache: 'no-store' }
            );
            const data = res.ok ? await res.json() : null;
            return { data };
          } catch {
            return { data: null };
          }
        },
      }),
    }),
  };
}

const headers = {
  apikey: serviceRoleKey,
  Authorization: `Bearer ${serviceRoleKey}`,
  'Content-Type': 'application/json',
};

export async function fetchProject(id: string) {
  if (!supabaseUrl || !serviceRoleKey) return null;

  const select = [
    '*',
    'media:project_media!project_media_project_id_fkey(*)',
    'stats:project_stats(*)',
    'timeline:project_timeline_phases(*)',
    'cover_image:project_media!projects_cover_image_id_fkey(*)',
  ].join(',');

  try {
    const res = await fetch(
      `${supabaseUrl}/rest/v1/projects?id=eq.${id}&select=${encodeURIComponent(select)}`,
      { headers, cache: 'no-store' }
    );
    if (!res.ok) return null;
    const data = await res.json();
    return data?.[0] || null;
  } catch {
    return null;
  }
}

export async function uploadFile(fileBuffer: ArrayBuffer, contentType: string, filePath: string) {
  if (!supabaseUrl || !serviceRoleKey) return { error: 'Service role not configured' };

  const bucket = process.env.NEXT_PUBLIC_SUPABASE_BUCKET || 'BoardCDN';

  const res = await fetch(`${supabaseUrl}/storage/v1/object/${bucket}/${filePath}`, {
    method: 'POST',
    headers: {
      apikey: serviceRoleKey,
      Authorization: `Bearer ${serviceRoleKey}`,
      'Content-Type': contentType,
    },
    body: fileBuffer,
  });

  if (!res.ok) {
    const text = await res.text();
    return { error: text };
  }

  return { storage_path: filePath };
}

export async function deleteFile(storagePath: string) {
  if (!supabaseUrl || !serviceRoleKey) return { error: 'Service role not configured' };

  const bucket = process.env.NEXT_PUBLIC_SUPABASE_BUCKET || 'BoardCDN';

  const res = await fetch(`${supabaseUrl}/storage/v1/object/${bucket}/${storagePath}`, {
    method: 'DELETE',
    headers: {
      apikey: serviceRoleKey,
      Authorization: `Bearer ${serviceRoleKey}`,
    },
  });

  if (!res.ok) {
    const text = await res.text();
    return { error: text };
  }

  return { success: true };
}
