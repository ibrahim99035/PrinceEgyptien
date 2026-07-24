'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Trash2, Loader2, AlertTriangle, X } from 'lucide-react';

interface DeleteButtonProps {
  table: string;
  id: string;
  label: string;
  onDeleted?: () => void;
}

export default function DeleteButton({ table, id, label, onDeleted }: DeleteButtonProps) {
  const [confirming, setConfirming] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  const handleDelete = async () => {
    setLoading(true);
    setError('');
    const supabase = createClient();
    if (!supabase) {
      setError('Supabase non configuré.');
      setLoading(false);
      return;
    }
    const { error: delError } = await supabase
      .from(table)
      .delete()
      .eq('id', id);

    if (delError) {
      setError(delError.message);
      setLoading(false);
      return;
    }

    setConfirming(false);
    setLoading(false);
    router.refresh();
    onDeleted?.();
  };

  if (confirming) {
    return (
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm" onClick={() => setConfirming(false)}>
        <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 p-8 max-w-sm mx-4" onClick={(e) => e.stopPropagation()}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900">Confirmer la suppression</h3>
              <p className="text-sm text-slate-500">Cette action est irréversible.</p>
            </div>
          </div>
          <p className="text-sm text-slate-600 mb-6">
            Êtes-vous sûr de vouloir supprimer <strong>{label}</strong> ?
          </p>
          {error && (
            <p className="text-sm text-red-500 mb-4">{error}</p>
          )}
          <div className="flex gap-3">
            <button
              onClick={() => setConfirming(false)}
              className="flex-1 px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition-all text-sm flex items-center justify-center gap-2"
            >
              <X className="w-4 h-4" />
              Annuler
            </button>
            <button
              onClick={handleDelete}
              disabled={loading}
              className="flex-1 px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl transition-all text-sm flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Trash2 className="w-4 h-4" />
              )}
              {loading ? 'Suppression...' : 'Supprimer'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <button
      onClick={() => setConfirming(true)}
      className="p-2 text-slate-400 hover:text-red-500 hover:bg-slate-100 rounded-lg transition-all"
      title={`Supprimer ${label}`}
    >
      <Trash2 className="w-4 h-4" />
    </button>
  );
}
