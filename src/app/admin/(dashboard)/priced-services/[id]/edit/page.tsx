import { createServerSupabaseClient } from '@/lib/supabase/server';
import { notFound } from 'next/navigation';
import PricedServiceForm from '../../PricedServiceForm';

export const metadata = {
  title: 'Modifier la Prestation | Admin',
};

export default async function EditPricedServicePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createServerSupabaseClient();

  if (!supabase) notFound();

  const { data: service } = await supabase
    .from('priced_services')
    .select('*')
    .eq('id', id)
    .single();

  if (!service) notFound();

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-extrabold text-slate-900">Modifier la prestation</h1>
        <p className="text-slate-500 mt-1">{service.title_fr}</p>
      </div>
      <PricedServiceForm service={service} />
    </div>
  );
}
