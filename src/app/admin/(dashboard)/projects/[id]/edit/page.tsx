import React from 'react';
import { fetchProject } from '@/lib/supabase/service-role';
import ProjectForm from '@/components/admin/ProjectForm';

export const generateMetadata = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  return {
    title: `Modifier Projet #${id} | Admin`,
  };
};

export default async function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const project = await fetchProject(id);

  if (!project) {
    return (
      <div>
        <div className="mb-8">
          <h1 className="text-3xl font-heading font-extrabold text-slate-900">Modifier le projet</h1>
          <p className="text-slate-500 mt-1">ID: {id}</p>
        </div>
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 text-center">
          <p className="text-slate-500 mb-2">Projet introuvable</p>
          <p className="text-slate-400 text-sm">Vérifiez que l'ID est correct.</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-extrabold text-slate-900">Modifier le projet</h1>
        <p className="text-slate-500 mt-1">ID: {id}</p>
      </div>
      <ProjectForm projectId={id} initialData={project} />
    </div>
  );
}
