'use client';

import { Plus, Trash2, GripVertical } from 'lucide-react';

interface StatEntry {
  id?: string;
  label_fr: string;
  value: number;
  unit: string;
  icon: string;
  sort_order: number;
}

interface StatsEditorProps {
  items: StatEntry[];
  onChange: (items: StatEntry[]) => void;
}

const ICON_OPTIONS = [
  { value: 'HardHat', label: 'Casque' },
  { value: 'Building2', label: 'Bâtiment' },
  { value: 'Users', label: 'Utilisateurs' },
  { value: 'Ruler', label: 'Règle' },
  { value: 'Clock', label: 'Horloge' },
  { value: 'Trophy', label: 'Trophée' },
  { value: 'ShieldCheck', label: 'Bouclier' },
  { value: 'Leaf', label: 'Feuille' },
  { value: 'Wrench', label: 'Clé' },
];

export default function StatsEditor({ items, onChange }: StatsEditorProps) {
  const addItem = () => {
    onChange([
      ...items,
      { label_fr: '', value: 0, unit: '', icon: 'HardHat', sort_order: items.length },
    ]);
  };

  const removeItem = (index: number) => {
    onChange(items.filter((_, i) => i !== index).map((item, i) => ({ ...item, sort_order: i })));
  };

  const moveUp = (index: number) => {
    if (index === 0) return;
    const arr = [...items];
    [arr[index - 1], arr[index]] = [arr[index], arr[index - 1]];
    onChange(arr.map((item, i) => ({ ...item, sort_order: i })));
  };

  const update = (index: number, field: keyof StatEntry, value: string | number) => {
    const arr = items.map((item, i) =>
      i === index ? { ...item, [field]: field === 'value' ? Number(value) || 0 : value } : item
    );
    onChange(arr);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">Ajoutez des indicateurs clés pour ce projet.</p>
        <button type="button" onClick={addItem} className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-sm transition-all flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Ajouter
        </button>
      </div>
      {items.length === 0 && (
        <p className="text-center py-12 text-slate-400 text-sm">Aucune statistique. Cliquez sur "Ajouter".</p>
      )}
      <div className="space-y-3">
        {items.map((item, i) => (
          <div key={i} className="flex items-start gap-3 bg-slate-50 rounded-xl border border-slate-200 p-4">
            <button type="button" onClick={() => moveUp(i)} className="p-1 text-slate-300 hover:text-slate-500 mt-1">
              <GripVertical className="w-4 h-4" />
            </button>
            <div className="flex-1 grid grid-cols-4 gap-3">
              <input
                type="text"
                value={item.label_fr}
                onChange={(e) => update(i, 'label_fr', e.target.value)}
                placeholder="Libellé (ex: Projets livrés)"
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
              />
              <input
                type="number"
                value={item.value}
                onChange={(e) => update(i, 'value', e.target.value)}
                placeholder="Valeur"
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
              />
              <input
                type="text"
                value={item.unit}
                onChange={(e) => update(i, 'unit', e.target.value)}
                placeholder="Unité (ex: +, m², %)"
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
              />
              <select
                value={item.icon}
                onChange={(e) => update(i, 'icon', e.target.value)}
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
              >
                {ICON_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
            <button type="button" onClick={() => removeItem(i)} className="p-2 text-slate-400 hover:text-red-500 mt-1">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
