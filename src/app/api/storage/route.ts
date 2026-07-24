import { NextRequest } from 'next/server';
import { uploadFile, deleteFile } from '@/lib/supabase/service-role';

export async function POST(request: NextRequest) {
  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return Response.json({ error: 'Invalid form data' }, { status: 400 });
  }

  const file = formData.get('file') as File | null;
  const projectId = formData.get('projectId') as string | null;

  if (!file) {
    return Response.json({ error: 'No file provided' }, { status: 400 });
  }

  const ext = file.name.split('.').pop() || 'bin';
  const fileName = `${Date.now()}_${Math.random().toString(36).slice(2)}.${ext}`;
  const filePath = `projects/${projectId || 'new'}/${fileName}`;

  const arrayBuffer = await file.arrayBuffer();

  const result = await uploadFile(arrayBuffer, file.type, filePath);
  if ('error' in result && result.error) {
    return Response.json({ error: result.error }, { status: 500 });
  }

  return Response.json({ storage_path: result.storage_path }, { status: 200 });
}

export async function DELETE(request: NextRequest) {
  const storagePath = request.nextUrl.searchParams.get('path');
  if (!storagePath) {
    return Response.json({ error: 'No path provided' }, { status: 400 });
  }

  const result = await deleteFile(storagePath);
  if ('error' in result && result.error) {
    return Response.json({ error: result.error }, { status: 500 });
  }

  return Response.json({ success: true }, { status: 200 });
}
