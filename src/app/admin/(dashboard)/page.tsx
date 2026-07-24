import React from 'react';
import Link from 'next/link';
import { FolderKanban, PlusCircle, Eye, FileText, TrendingUp, Users } from 'lucide-react';
import { getProjectStats, getAdminProjects } from '@/lib/queries/projects';

export const metadata = {
  title: 'Tableau de bord | Admin',
};

export default async function AdminDashboardPage() {
  const [statsData, allProjects] = await Promise.all([
    getProjectStats(),
    getAdminProjects(),
  ]);

  const stats = [
    { label: 'Projets publiés', value: statsData.published, icon: FolderKanban, color: 'text-orange-500', bg: 'bg-orange-50' },
    { label: 'Projets en brouillon', value: statsData.draft, icon: FileText, color: 'text-amber-500', bg: 'bg-amber-50' },
    { label: 'Vues totales', value: (statsData.totalViews ?? 0).toLocaleString('fr-FR'), icon: Eye, color: 'text-blue-500', bg: 'bg-blue-50' },
    { label: 'Visiteurs', value: '—', icon: Users, color: 'text-emerald-500', bg: 'bg-emerald-50' },
  ];

  const recentProjects = allProjects.slice(0, 4).map((p) => ({
    title: p.title,
    status: p.status === 'published' ? 'Publié' : p.status === 'draft' ? 'Brouillon' : 'Archivé',
    date: p.updated_at ?? p.published_at ?? '',
    views: p.view_count ?? 0,
  }));

  const totalViews = statsData.totalViews ?? 0;

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-heading font-extrabold text-slate-900">Tableau de bord</h1>
          <p className="text-slate-500 mt-1">Bienvenue dans l&apos;administration</p>
        </div>
        <Link
          href="/admin/projects/new"
          className="px-5 py-3 bg-gradient-to-r from-orange-500 to-amber-600 text-white font-bold rounded-xl hover:from-orange-600 hover:to-amber-700 transition-all shadow-lg flex items-center gap-2"
        >
          <PlusCircle className="w-5 h-5" />
          Nouveau projet
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 ${stat.bg} rounded-xl flex items-center justify-center`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <TrendingUp className="w-4 h-4 text-emerald-500" />
            </div>
            <div className="text-3xl font-extrabold text-slate-900 mb-1">{stat.value}</div>
            <div className="text-sm text-slate-500 font-medium">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">Projets récents</h2>
          <Link href="/admin/projects" className="text-sm font-bold text-orange-500 hover:text-orange-600 transition-colors">
            Voir tout
          </Link>
        </div>
        <div className="divide-y divide-slate-100">
          {recentProjects.map((project) => (
            <div key={project.title} className="px-6 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 rounded-full bg-orange-500" />
                <div>
                  <p className="font-bold text-slate-900">{project.title}</p>
                  <p className="text-xs text-slate-500">{project.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <span className={`px-2.5 py-1 text-xs font-bold rounded-full ${
                  project.status === 'Publié'
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-amber-100 text-amber-700'
                }`}>
                  {project.status}
                </span>
                <span className="text-sm text-slate-500">{project.views.toLocaleString('fr-FR')} vues</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
