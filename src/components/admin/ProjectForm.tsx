'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Save, Eye, Loader2, AlertTriangle } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import StatsEditor from './StatsEditor';
import TimelineEditor from './TimelineEditor';
import MediaManager from './MediaManager';
import type { Project, ProjectMedia, ProjectStat, ProjectTimelinePhase } from '@/lib/types';

const TABS = [
  { id: 'general', label: 'Général' },
  { id: 'content', label: 'Contenu' },
  { id: 'media', label: 'Médias' },
  { id: 'timeline', label: 'Chronologie' },
  { id: 'stats', label: 'Statistiques' },
  { id: 'seo', label: 'SEO' },
];

interface ProjectFormProps {
  projectId?: string;
  initialData?: Project & {
    media?: ProjectMedia[];
    stats?: ProjectStat[];
    timeline?: ProjectTimelinePhase[];
  };
}

export default function ProjectForm({ projectId, initialData }: ProjectFormProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('general');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [formData, setFormData] = useState({
    title: initialData?.title || '',
    slug: initialData?.slug || '',
    subtitle: initialData?.subtitle || '',
    category_id: initialData?.category_id || '',
    status: initialData?.status || 'draft',
    is_featured: initialData?.is_featured || false,
    client_name: initialData?.client_name || '',
    client_confidential: initialData?.client_confidential || false,
    location_city: initialData?.location_city || '',
    location_country: initialData?.location_country || '',
    completion_year: initialData?.completion_year || new Date().getFullYear(),
    duration_months: initialData?.duration_months || '',
    budget_range: initialData?.budget_range || '',
    budget_visible: initialData?.budget_visible || false,
    surface_area_m2: initialData?.surface_area_m2 || '',
    scope_summary: initialData?.scope_summary || '',
    scope_full: initialData?.scope_full || '',
    challenges: initialData?.challenges || '',
    solutions: initialData?.solutions || '',
    outcome: initialData?.outcome || '',
    materials: (initialData?.materials_used || []).join(', '),
    equipment: (initialData?.equipment_used || []).join(', '),
    meta_title: initialData?.meta_title || '',
    meta_description: initialData?.meta_description || '',
  });

  const [stats, setStats] = useState<Array<{ label_fr: string; value: number; unit: string; icon: string; sort_order: number }>>(
    (initialData?.stats || []).map((s) => ({
      label_fr: s.label_fr,
      value: s.value,
      unit: s.unit || '',
      icon: s.icon || 'HardHat',
      sort_order: s.sort_order,
    }))
  );

  const [timeline, setTimeline] = useState<Array<{ phase_label_fr: string; phase_order: number; start_date: string; end_date: string; description_fr: string }>>(
    (initialData?.timeline || []).map((t) => ({
      phase_label_fr: t.phase_label_fr,
      phase_order: t.phase_order,
      start_date: t.start_date || '',
      end_date: t.end_date || '',
      description_fr: t.description_fr || '',
    }))
  );

  const [media, setMedia] = useState<Array<{ storage_path: string; media_type: 'image' | 'video' | 'document' | 'before_after_pair'; alt_text_fr: string; caption_fr: string; is_cover: boolean; sort_order: number }>>(
    (initialData?.media || []).map((m) => ({
      storage_path: m.storage_path,
      media_type: m.media_type,
      alt_text_fr: m.alt_text_fr || '',
      caption_fr: m.caption_fr || '',
      is_cover: m.is_cover,
      sort_order: m.sort_order,
    }))
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const generateSlug = (title: string) =>
    title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const title = e.target.value;
    setFormData((prev) => ({
      ...prev,
      title,
      slug: prev.slug || generateSlug(title),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSaving(true);

    const supabase = createClient();
    if (!supabase) {
      setError('Supabase non configuré.');
      setSaving(false);
      return;
    }

    const projectPayload = {
      title: formData.title,
      slug: formData.slug || generateSlug(formData.title),
      subtitle: formData.subtitle || null,
      category_id: formData.category_id || null,
      status: formData.status,
      is_featured: formData.is_featured,
      client_name: formData.client_name || null,
      client_confidential: formData.client_confidential,
      location_city: formData.location_city || null,
      location_country: formData.location_country || null,
      completion_year: formData.completion_year ? Number(formData.completion_year) : null,
      duration_months: formData.duration_months ? Number(formData.duration_months) : null,
      budget_range: formData.budget_range || null,
      budget_visible: formData.budget_visible,
      surface_area_m2: formData.surface_area_m2 ? Number(formData.surface_area_m2) : null,
      scope_summary: formData.scope_summary || null,
      scope_full: formData.scope_full || null,
      challenges: formData.challenges || null,
      solutions: formData.solutions || null,
      outcome: formData.outcome || null,
      materials_used: formData.materials ? formData.materials.split(',').map((s) => s.trim()).filter(Boolean) : [],
      equipment_used: formData.equipment ? formData.equipment.split(',').map((s) => s.trim()).filter(Boolean) : [],
      meta_title: formData.meta_title || null,
      meta_description: formData.meta_description || null,
      updated_at: new Date().toISOString(),
    };

    let projectIdValue = projectId || '';

    try {
      if (projectIdValue) {
        const { error: updateError } = await supabase
          .from('projects')
          .update(projectPayload)
          .eq('id', projectIdValue);

        if (updateError) throw new Error(updateError.message);
      } else {
        const { data: newProject, error: insertError } = await supabase
          .from('projects')
          .insert({ ...projectPayload, created_at: new Date().toISOString(), published_at: formData.status === 'published' ? new Date().toISOString() : null })
          .select('id')
          .single();

        if (insertError) throw new Error(insertError.message);
        projectIdValue = newProject.id;
      }

      if (projectIdValue) {
        await supabase.from('project_media').delete().eq('project_id', projectIdValue);
        let coverMediaId: string | null = null;
        if (media.length > 0) {
          const { data: insertedMedia, error: mediaError } = await supabase.from('project_media').insert(
            media.map((m) => ({
              project_id: projectIdValue,
              storage_path: m.storage_path,
              media_type: m.media_type,
              alt_text_fr: m.alt_text_fr || null,
              caption_fr: m.caption_fr || null,
              is_cover: m.is_cover,
              sort_order: m.sort_order,
            }))
          ).select('id, is_cover');
          if (mediaError) throw new Error(mediaError.message);
          const cover = insertedMedia?.find((m) => m.is_cover);
          if (cover) coverMediaId = cover.id;
        }
        await supabase
          .from('projects')
          .update({ cover_image_id: coverMediaId })
          .eq('id', projectIdValue);

        await supabase.from('project_stats').delete().eq('project_id', projectIdValue);
        if (stats.length > 0) {
          const { error: statsError } = await supabase.from('project_stats').insert(
            stats.map((s) => ({
              project_id: projectIdValue,
              label_fr: s.label_fr,
              value: s.value,
              unit: s.unit || null,
              icon: s.icon || null,
              sort_order: s.sort_order,
            }))
          );
          if (statsError) throw new Error(statsError.message);
        }

        await supabase.from('project_timeline_phases').delete().eq('project_id', projectIdValue);
        if (timeline.length > 0) {
          const { error: timelineError } = await supabase.from('project_timeline_phases').insert(
            timeline.map((t) => ({
              project_id: projectIdValue,
              phase_label_fr: t.phase_label_fr,
              phase_order: t.phase_order,
              start_date: t.start_date || null,
              end_date: t.end_date || null,
              description_fr: t.description_fr || null,
            }))
          );
          if (timelineError) throw new Error(timelineError.message);
        }
      }

      setSuccess(projectId ? 'Projet mis à jour avec succès.' : 'Projet créé avec succès.');
      if (!projectId) {
        setTimeout(() => router.push(`/admin/projects/${projectIdValue}/edit`), 1000);
      }
      router.refresh();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Erreur lors de la sauvegarde.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex overflow-x-auto gap-1 mb-8 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`px-5 py-2.5 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${
              activeTab === tab.id
                ? 'bg-slate-900 text-white shadow-md'
                : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {error && (
        <div className="mb-6 px-6 py-4 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      {success && (
        <div className="mb-6 px-6 py-4 bg-emerald-50 border border-emerald-200 rounded-xl">
          <p className="text-sm text-emerald-700 font-bold">{success}</p>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
        {activeTab === 'general' && (
          <div className="space-y-8 max-w-3xl">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Titre du projet *</label>
                <input type="text" name="title" value={formData.title} onChange={handleTitleChange} required
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
                  placeholder="Villa Lumière" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Slug</label>
                <input type="text" name="slug" value={formData.slug} onChange={handleChange}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
                  placeholder="villa-lumiere" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Sous-titre</label>
                <input type="text" name="subtitle" value={formData.subtitle} onChange={handleChange}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
                  placeholder="Une villa d'exception" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Catégorie</label>
                <select name="category_id" value={formData.category_id} onChange={handleChange}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all">
                  <option value="">Sélectionnez...</option>
                  <option value="residentiel">Résidentiel</option>
                  <option value="commercial">Commercial</option>
                  <option value="industriel">Industriel</option>
                  <option value="infrastructure">Infrastructure</option>
                  <option value="sante">Santé</option>
                </select>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Ville</label>
                <input type="text" name="location_city" value={formData.location_city} onChange={handleChange}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
                  placeholder="Casablanca" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Pays</label>
                <input type="text" name="location_country" value={formData.location_country} onChange={handleChange}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
                  placeholder="Maroc" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Année de réalisation</label>
                <input type="number" name="completion_year" value={formData.completion_year} onChange={handleChange}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Durée (mois)</label>
                <input type="number" name="duration_months" value={formData.duration_months} onChange={handleChange}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
                  placeholder="18" />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Client</label>
                <input type="text" name="client_name" value={formData.client_name} onChange={handleChange}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
                  placeholder="Nom du client" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Budget</label>
                <input type="text" name="budget_range" value={formData.budget_range} onChange={handleChange}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
                  placeholder="8M - 12M DH" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Surface (m²)</label>
                <input type="number" name="surface_area_m2" value={formData.surface_area_m2} onChange={handleChange}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
                  placeholder="1200" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Statut</label>
                <select name="status" value={formData.status} onChange={handleChange}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all">
                  <option value="draft">Brouillon</option>
                  <option value="published">Publié</option>
                  <option value="archived">Archivé</option>
                </select>
              </div>
            </div>

            <div className="flex flex-wrap gap-8 pt-4 border-t border-slate-100">
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" name="is_featured" checked={formData.is_featured} onChange={handleChange}
                  className="w-5 h-5 rounded border-slate-300 text-orange-500 focus:ring-orange-500" />
                <span className="text-sm font-medium text-slate-700">Projet à la une</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" name="client_confidential" checked={formData.client_confidential} onChange={handleChange}
                  className="w-5 h-5 rounded border-slate-300 text-orange-500 focus:ring-orange-500" />
                <span className="text-sm font-medium text-slate-700">Client confidentiel</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" name="budget_visible" checked={formData.budget_visible} onChange={handleChange}
                  className="w-5 h-5 rounded border-slate-300 text-orange-500 focus:ring-orange-500" />
                <span className="text-sm font-medium text-slate-700">Afficher le budget</span>
              </label>
            </div>
          </div>
        )}

        {activeTab === 'content' && (
          <div className="space-y-8 max-w-4xl">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Résumé (affiché sur la carte)</label>
              <textarea name="scope_summary" value={formData.scope_summary} onChange={handleChange} rows={3}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all resize-none"
                placeholder="Brève description du projet..." />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Description complète</label>
              <textarea name="scope_full" value={formData.scope_full} onChange={handleChange} rows={8}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all resize-none font-mono"
                placeholder="Description détaillée du projet (supporte le Markdown)..." />
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Défis</label>
                <textarea name="challenges" value={formData.challenges} onChange={handleChange} rows={5}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all resize-none"
                  placeholder="Défis rencontrés..." />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Solutions</label>
                <textarea name="solutions" value={formData.solutions} onChange={handleChange} rows={5}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all resize-none"
                  placeholder="Solutions apportées..." />
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Résultat / Outcome</label>
              <textarea name="outcome" value={formData.outcome} onChange={handleChange} rows={4}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all resize-none"
                placeholder="Résultat final du projet..." />
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Matériaux (séparés par des virgules)</label>
                <input type="text" name="materials" value={formData.materials} onChange={handleChange}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
                  placeholder="Béton Armé, Verre, Bois" />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Équipements (séparés par des virgules)</label>
                <input type="text" name="equipment" value={formData.equipment} onChange={handleChange}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
                  placeholder="Grue TP, Pompe à Béton" />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'media' && (
          <MediaManager projectId={projectId || null} items={media} onChange={setMedia} />
        )}

        {activeTab === 'timeline' && (
          <TimelineEditor items={timeline} onChange={setTimeline} />
        )}

        {activeTab === 'stats' && (
          <StatsEditor items={stats} onChange={setStats} />
        )}

        {activeTab === 'seo' && (
          <div className="space-y-8 max-w-3xl">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Meta title</label>
              <input type="text" name="meta_title" value={formData.meta_title} onChange={handleChange}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
                placeholder="Le Prince Egyptien - Projet: Villa Lumière" />
              <p className="text-xs text-slate-400 mt-1">{formData.meta_title.length} caractères</p>
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Meta description</label>
              <textarea name="meta_description" value={formData.meta_description} onChange={handleChange} rows={3}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all resize-none"
                placeholder="Découvrez la réalisation du projet Villa Lumière par Le Prince Egyptien..." />
              <p className="text-xs text-slate-400 mt-1">{formData.meta_description.length} caractères</p>
            </div>
            <div className="bg-slate-50 rounded-xl border border-slate-200 p-6">
              <h4 className="text-sm font-bold text-slate-700 mb-3">Aperçu Google</h4>
              <div className="bg-white rounded-lg border border-slate-200 p-4">
                <p className="text-sm text-blue-600 hover:underline cursor-pointer">
                  {process.env.NEXT_PUBLIC_SITE_URL || 'https://princeegyptien.ma'}/realisations/{formData.slug || 'slug'}
                </p>
                <p className="text-lg text-blue-800 font-medium mt-1">
                  {formData.meta_title || formData.title || 'Titre du projet'}
                </p>
                <p className="text-sm text-slate-500 mt-1">
                  {formData.meta_description || formData.scope_summary || 'Description du projet...'}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between mt-8">
        <div />
        <div className="flex items-center gap-3">
          <button type="button"
            className="px-6 py-3 bg-slate-100 text-slate-700 font-bold rounded-xl hover:bg-slate-200 transition-all flex items-center gap-2">
            <Eye className="w-4 h-4" />
            Aperçu
          </button>
          <button type="submit" disabled={saving}
            className="px-8 py-3 bg-gradient-to-r from-orange-500 to-amber-600 text-white font-bold rounded-xl hover:from-orange-600 hover:to-amber-700 transition-all shadow-lg flex items-center gap-2 disabled:opacity-70">
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            {saving ? 'Enregistrement...' : projectId ? 'Mettre à jour' : 'Créer le projet'}
          </button>
        </div>
      </div>
    </form>
  );
}
