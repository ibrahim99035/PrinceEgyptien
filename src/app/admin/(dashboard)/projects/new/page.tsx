import React from 'react';
import ProjectForm from '@/components/admin/ProjectForm';

export const metadata = {
  title: 'Nouveau Projet | Admin',
};

export default function NewProjectPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-extrabold text-slate-900">Nouveau projet</h1>
        <p className="text-slate-500 mt-1">Créez un nouveau projet de construction</p>
      </div>
      <ProjectForm />
    </div>
  );
}
