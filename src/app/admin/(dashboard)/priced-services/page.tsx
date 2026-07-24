import React from 'react';
import Link from 'next/link';
import { PlusCircle, Search, Edit, Eye, TrendingUp } from 'lucide-react';
import { getAdminPricedServices } from '@/lib/queries/priced-services';
import DeleteButton from '@/components/admin/DeleteButton';

export const metadata = {
  title: 'Gestion des Prestations | Admin',
};

export default async function AdminPricedServicesPage() {
  const services = await getAdminPricedServices();

  const formatPrice = (price: number) =>
    price.toLocaleString('fr-FR');

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-heading font-extrabold text-slate-900">Prestations</h1>
          <p className="text-slate-500 mt-1">Gérez vos prestations et tarifs</p>
        </div>
        <Link
          href="/admin/priced-services/new"
          className="px-5 py-3 bg-gradient-to-r from-orange-500 to-amber-600 text-white font-bold rounded-xl hover:from-orange-600 hover:to-amber-700 transition-all shadow-lg flex items-center gap-2"
        >
          <PlusCircle className="w-5 h-5" />
          Nouvelle prestation
        </Link>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Prestation</th>
                <th className="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Catégorie</th>
                <th className="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Prix</th>
                <th className="text-left px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Statut</th>
                <th className="text-right px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {services.map((service) => (
                <tr key={service.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <Link href={`/admin/priced-services/${service.id}/edit`} className="font-bold text-slate-900 hover:text-orange-600 transition-colors flex items-center gap-2">
                      {service.title_fr}
                      {service.is_featured && (
                        <TrendingUp className="w-4 h-4 text-orange-500" />
                      )}
                    </Link>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">{service.category || '—'}</td>
                  <td className="px-6 py-4 text-sm font-bold text-slate-900">
                    {formatPrice(service.price)} {service.price_unit}
                    {service.price_per !== 'unité' && <span className="text-slate-400 font-normal"> /{service.price_per}</span>}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 text-xs font-bold rounded-full ${
                      service.is_active
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-slate-100 text-slate-500'
                    }`}>
                      {service.is_active ? 'Actif' : 'Inactif'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Link
                        href={`/prestations#${service.slug}`}
                        className="p-2 text-slate-400 hover:text-orange-500 hover:bg-slate-100 rounded-lg transition-all"
                        target="_blank"
                      >
                        <Eye className="w-4 h-4" />
                      </Link>
                      <Link
                        href={`/admin/priced-services/${service.id}/edit`}
                        className="p-2 text-slate-400 hover:text-blue-500 hover:bg-slate-100 rounded-lg transition-all"
                      >
                        <Edit className="w-4 h-4" />
                      </Link>
                      <DeleteButton table="priced_services" id={service.id} label={service.title_fr} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {services.length === 0 && (
          <div className="text-center py-16">
            <p className="text-slate-500 text-lg mb-2">Aucune prestation</p>
            <p className="text-slate-400 text-sm mb-6">Créez votre première prestation avec tarif.</p>
            <Link
              href="/admin/priced-services/new"
              className="inline-flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-orange-500 to-amber-600 text-white font-bold rounded-xl hover:from-orange-600 hover:to-amber-700 transition-all shadow-lg"
            >
              <PlusCircle className="w-5 h-5" />
              Nouvelle prestation
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
