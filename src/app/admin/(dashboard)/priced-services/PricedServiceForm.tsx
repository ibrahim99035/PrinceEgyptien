'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Loader2, Save, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

interface PricedServiceFormProps {
  service?: {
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
  };
}

const CATEGORIES = [
  'Construction Neuve',
  'Rénovation',
  'Études',
  'VRD',
  'Aménagement',
  'Énergie',
];

export default function PricedServiceForm({ service }: PricedServiceFormProps) {
  const router = useRouter();
  const supabase = createClient();
  const isEdit = !!service;

  const [form, setForm] = useState({
    title_fr: service?.title_fr || '',
    slug: service?.slug || '',
    description_fr: service?.description_fr || '',
    price: service?.price?.toString() || '',
    price_unit: service?.price_unit || 'DH',
    price_per: service?.price_per || 'unité',
    category: service?.category || '',
    features: service?.features?.join('\n') || '',
    is_featured: service?.is_featured || false,
    is_active: service?.is_active ?? true,
    sort_order: service?.sort_order?.toString() || '0',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (field: string, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field === 'title_fr' && !isEdit) {
      setForm((prev) => ({
        ...prev,
        slug: (value as string)
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, ''),
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!supabase) {
      setError('Supabase non configuré.');
      setLoading(false);
      return;
    }

    const payload = {
      title_fr: form.title_fr,
      slug: form.slug,
      description_fr: form.description_fr || null,
      price: parseFloat(form.price) || 0,
      price_unit: form.price_unit,
      price_per: form.price_per,
      category: form.category || null,
      features: form.features.split('\n').map((f) => f.trim()).filter(Boolean),
      is_featured: form.is_featured,
      is_active: form.is_active,
      sort_order: parseInt(form.sort_order) || 0,
    };

    if (isEdit) {
      const { error: updateError } = await supabase
        .from('priced_services')
        .update(payload)
        .eq('id', service!.id);

      if (updateError) {
        setError(updateError.message);
        setLoading(false);
        return;
      }
    } else {
      const { error: insertError } = await supabase
        .from('priced_services')
        .insert(payload);

      if (insertError) {
        setError(insertError.message);
        setLoading(false);
        return;
      }
    }

    router.push('/admin/priced-services');
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-8">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 space-y-6">
        {error && (
          <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-sm font-medium">
            {error}
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Titre *</label>
            <input
              type="text"
              required
              value={form.title_fr}
              onChange={(e) => handleChange('title_fr', e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
              placeholder="Construction Villa de Luxe"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Slug *</label>
            <input
              type="text"
              required
              value={form.slug}
              onChange={(e) => handleChange('slug', e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
              placeholder="construction-villa-luxe"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">Description</label>
          <textarea
            rows={3}
            value={form.description_fr}
            onChange={(e) => handleChange('description_fr', e.target.value)}
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all resize-none"
            placeholder="Description détaillée de la prestation..."
          />
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Prix *</label>
            <input
              type="number"
              required
              step="0.01"
              value={form.price}
              onChange={(e) => handleChange('price', e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
              placeholder="8500"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Devise</label>
            <select
              value={form.price_unit}
              onChange={(e) => handleChange('price_unit', e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
            >
              <option value="DH">DH</option>
              <option value="€">€</option>
              <option value="$">$</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Unité</label>
            <select
              value={form.price_per}
              onChange={(e) => handleChange('price_per', e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
            >
              <option value="unité">Forfait</option>
              <option value="m²">m²</option>
              <option value="heure">Heure</option>
              <option value="jour">Jour</option>
              <option value="mois">Mois</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">Catégorie</label>
          <select
            value={form.category}
            onChange={(e) => handleChange('category', e.target.value)}
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
          >
            <option value="">Sélectionner une catégorie</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">
            Caractéristiques (une par ligne)
          </label>
          <textarea
            rows={5}
            value={form.features}
            onChange={(e) => handleChange('features', e.target.value)}
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all resize-none font-mono"
            placeholder="Étude architecturale personnalisée&#10;Matériaux haut de gamme&#10;Domotique intégrée"
          />
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Ordre</label>
            <input
              type="number"
              value={form.sort_order}
              onChange={(e) => handleChange('sort_order', e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
            />
          </div>
          <div className="flex items-end gap-4">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={form.is_featured}
                onChange={(e) => handleChange('is_featured', e.target.checked)}
                className="w-5 h-5 rounded border-slate-300 text-orange-500 focus:ring-orange-500"
              />
              <span className="text-sm font-bold text-slate-700">Mis en avant</span>
            </label>
          </div>
          <div className="flex items-end gap-4">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={form.is_active}
                onChange={(e) => handleChange('is_active', e.target.checked)}
                className="w-5 h-5 rounded border-slate-300 text-emerald-500 focus:ring-emerald-500"
              />
              <span className="text-sm font-bold text-slate-700">Actif</span>
            </label>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-3.5 bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white font-bold rounded-xl transition-all shadow-lg disabled:opacity-70 flex items-center gap-2"
        >
          {loading ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            <Save className="w-5 h-5" />
          )}
          {loading ? 'Enregistrement...' : isEdit ? 'Mettre à jour' : 'Créer la prestation'}
        </button>
        <Link
          href="/admin/priced-services"
          className="px-6 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition-all flex items-center gap-2"
        >
          <ArrowLeft className="w-5 h-5" />
          Annuler
        </Link>
      </div>
    </form>
  );
}
