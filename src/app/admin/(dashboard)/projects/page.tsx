import React from 'react';
import Link from 'next/link';
import { PlusCircle, Search, Filter, Eye, Edit } from 'lucide-react';
import { getAdminProjects } from '@/lib/queries/projects';
import DeleteButton from '@/components/admin/DeleteButton';

export const metadata = {
  title: 'Gestion des Projets | Admin',
};

const statusConfig: Record<string, { label: string; class: string }> = {
  published: { label: 'Publié', class: 'bg-emerald-100 text-emerald-700' },
  draft: { label: 'Brouillon', class: 'bg-amber-100 text-amber-700' },
  archived: { label: 'Archivé', class: 'bg-slate-100 text-slate-500' },
};

export default async function AdminProjectsPage() {
  const projects = await getAdminProjects();

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-heading font-extrabold text-slate-900">Projets</h1>
          <p className="text-slate-500 mt-1">Gérez l&apos;ensemble de vos projets</p>
        </div>
        <Link
          href="/admin/projects/new"
          className="px-5 py-3 bg-gradient-to-r from-orange-500 to-amber-600 text-white font-bold rounded-xl hover:from-orange-600 hover:to-amber-700 transition-all shadow-lg flex items-center gap-2"
        >
          <PlusCircle className="w-5 h-5" />
          Nouveau projet
        </Link>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Rechercher un projet..."
            className="w-full bg-white border border-slate-200 rounded-xl py-3.5 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
          />
        </div>
        <button className="flex items-center gap-2 px-4 py-3.5 bg-white border border-slate-200 rounded-xl text-sm font-medium text-slate-600 hover:border-slate-300 transition-all">
          <Filter className="w-4 h-4" />
          Filtres
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Projet</th>
                <th className="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Catégorie</th>
                <th className="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Statut</th>
                <th className="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Vues</th>
                <th className="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Mis à jour</th>
                <th className="text-right px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {projects.map((project) => {
                const status = statusConfig[project.status] ?? statusConfig.draft;
                return (
                  <tr key={project.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <Link href={`/admin/projects/${project.id}/edit`} className="font-bold text-slate-900 hover:text-orange-600 transition-colors">
                        {project.title}
                      </Link>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500">{project.category?.label_fr ?? '—'}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 text-xs font-bold rounded-full ${status.class}`}>
                        {status.label}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500">{(project.view_count ?? 0).toLocaleString('fr-FR')}</td>
                    <td className="px-6 py-4 text-sm text-slate-500">{project.updated_at ?? project.published_at ?? '—'}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Link
                          href={`/realisations/${project.slug}`}
                          className="p-2 text-slate-400 hover:text-orange-500 hover:bg-slate-100 rounded-lg transition-all"
                          target="_blank"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                        <Link
                          href={`/admin/projects/${project.id}/edit`}
                          className="p-2 text-slate-400 hover:text-blue-500 hover:bg-slate-100 rounded-lg transition-all"
                        >
                          <Edit className="w-4 h-4" />
                        </Link>
                        <DeleteButton table="projects" id={project.id} label={project.title} />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between text-sm text-slate-500">
          <span>{projects.length} projet{(projects.length > 1 || projects.length === 0) ? 's' : ''}</span>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 bg-slate-100 rounded-lg text-sm font-medium hover:bg-slate-200 transition-colors">Précédent</button>
            <button className="px-3 py-1.5 bg-orange-500 text-white rounded-lg text-sm font-medium">1</button>
            <button className="px-3 py-1.5 bg-slate-100 rounded-lg text-sm font-medium hover:bg-slate-200 transition-colors">Suivant</button>
          </div>
        </div>
      </div>
    </div>
  );
}
