'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Upload, Trash2, Star, Loader2, GripVertical, ImageIcon } from 'lucide-react';
import { getStorageUrl } from '@/lib/storage';

interface MediaEntry {
  id?: string;
  storage_path: string;
  media_type: 'image' | 'video' | 'document' | 'before_after_pair';
  alt_text_fr: string;
  caption_fr: string;
  is_cover: boolean;
  sort_order: number;
}

interface MediaManagerProps {
  projectId: string | null;
  items: MediaEntry[];
  onChange: (items: MediaEntry[]) => void;
}

export default function MediaManager({ projectId, items, onChange }: MediaManagerProps) {
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);

    const formData = new FormData();
    formData.append('file', file);
    formData.append('projectId', projectId || 'new');

    try {
      const res = await fetch('/api/storage', { method: 'POST', body: formData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Upload failed');

      onChange([
        ...items,
        {
          storage_path: data.storage_path,
          media_type: 'image',
          alt_text_fr: '',
          caption_fr: '',
          is_cover: items.length === 0,
          sort_order: items.length,
        },
      ]);
    } catch (err) {
      console.error('Upload error:', err);
    } finally {
      setUploading(false);
    }
  };

  const removeItem = (index: number) => {
    onChange(items.filter((_, i) => i !== index).map((item, i) => ({ ...item, sort_order: i })));
  };

  const setCover = (index: number) => {
    onChange(items.map((item, i) => ({ ...item, is_cover: i === index })));
  };

  const moveUp = (index: number) => {
    if (index === 0) return;
    const arr = [...items];
    [arr[index - 1], arr[index]] = [arr[index], arr[index - 1]];
    onChange(arr.map((item, i) => ({ ...item, sort_order: i })));
  };

  const update = (index: number, field: keyof MediaEntry, value: string) => {
    const arr = items.map((item, i) => (i === index ? { ...item, [field]: value } : item));
    onChange(arr);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">Images, vidéos et documents du projet.</p>
        <label className="cursor-pointer px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-sm transition-all flex items-center gap-2">
          {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
          {uploading ? 'Upload...' : 'Uploader'}
          <input type="file" accept="image/*,video/*,.pdf" onChange={handleUpload} className="hidden" disabled={uploading} />
        </label>
      </div>

      {items.length === 0 && (
        <div className="text-center py-16 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
          <ImageIcon className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <p className="text-slate-500 mb-2 text-sm">Aucun média</p>
          <p className="text-slate-400 text-sm">Uploader des images pour illustrer le projet.</p>
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {items.map((item, i) => (
          <div key={i} className="group relative bg-slate-50 rounded-xl border border-slate-200 overflow-hidden">
            <div className="relative aspect-video bg-slate-100">
              <Image
                src={getStorageUrl(item.storage_path)}
                alt={item.alt_text_fr || 'Media'}
                fill
                className="object-cover"
                unoptimized
                sizes="(max-width: 768px) 50vw, 25vw"
              />
              {item.is_cover && (
                <div className="absolute top-2 left-2 px-2 py-1 bg-orange-500 text-white text-[10px] font-bold rounded-md">
                  Couverture
                </div>
              )}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
                <button
                  type="button"
                  onClick={() => setCover(i)}
                  className="p-2 bg-white/90 hover:bg-white rounded-lg text-slate-700 transition-all"
                  title="Définir comme couverture"
                >
                  <Star className={`w-4 h-4 ${item.is_cover ? 'fill-orange-500 text-orange-500' : ''}`} />
                </button>
                <button
                  type="button"
                  onClick={() => moveUp(i)}
                  className="p-2 bg-white/90 hover:bg-white rounded-lg text-slate-700 transition-all"
                  title="Déplacer"
                >
                  <GripVertical className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => removeItem(i)}
                  className="p-2 bg-red-500/90 hover:bg-red-600 rounded-lg text-white transition-all"
                  title="Supprimer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="p-3 space-y-2">
              <input
                type="text"
                value={item.alt_text_fr}
                onChange={(e) => update(i, 'alt_text_fr', e.target.value)}
                placeholder="Texte alternatif"
                className="w-full px-2 py-1 bg-white border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
              />
              <input
                type="text"
                value={item.caption_fr}
                onChange={(e) => update(i, 'caption_fr', e.target.value)}
                placeholder="Légende"
                className="w-full px-2 py-1 bg-white border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
