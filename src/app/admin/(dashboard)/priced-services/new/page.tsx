import PricedServiceForm from '../PricedServiceForm';

export const metadata = {
  title: 'Nouvelle Prestation | Admin',
};

export default function NewPricedServicePage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-heading font-extrabold text-slate-900">Nouvelle prestation</h1>
        <p className="text-slate-500 mt-1">Ajoutez un nouveau service avec tarif</p>
      </div>
      <PricedServiceForm />
    </div>
  );
}
