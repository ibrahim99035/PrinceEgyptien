'use client';

import { Plus, Trash2, GripVertical } from 'lucide-react';

interface PhaseEntry {
  id?: string;
  phase_label_fr: string;
  phase_order: number;
  start_date: string;
  end_date: string;
  description_fr: string;
}

interface TimelineEditorProps {
  items: PhaseEntry[];
  onChange: (items: PhaseEntry[]) => void;
}

export default function TimelineEditor({ items, onChange }: TimelineEditorProps) {
  const addItem = () => {
    onChange([
      ...items,
      { phase_label_fr: '', phase_order: items.length, start_date: '', end_date: '', description_fr: '' },
    ]);
  };

  const removeItem = (index: number) => {
    onChange(items.filter((_, i) => i !== index).map((item, i) => ({ ...item, phase_order: i })));
  };

  const moveUp = (index: number) => {
    if (index === 0) return;
    const arr = [...items];
    [arr[index - 1], arr[index]] = [arr[index], arr[index - 1]];
    onChange(arr.map((item, i) => ({ ...item, phase_order: i })));
  };

  const update = (index: number, field: keyof PhaseEntry, value: string) => {
    const arr = items.map((item, i) =>
      i === index ? { ...item, [field]: value } : item
    );
    onChange(arr);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">Définissez les phases clés du projet.</p>
        <button type="button" onClick={addItem} className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-sm transition-all flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Ajouter une phase
        </button>
      </div>
      {items.length === 0 && (
        <p className="text-center py-12 text-slate-400 text-sm">Aucune phase. Cliquez sur "Ajouter une phase".</p>
      )}
      <div className="space-y-3">
        {items.map((item, i) => (
          <div key={i} className="flex items-start gap-3 bg-slate-50 rounded-xl border border-slate-200 p-4">
            <button type="button" onClick={() => moveUp(i)} className="p-1 text-slate-300 hover:text-slate-500 mt-1">
              <GripVertical className="w-4 h-4" />
            </button>
            <div className="flex-1 space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  value={item.phase_label_fr}
                  onChange={(e) => update(i, 'phase_label_fr', e.target.value)}
                  placeholder="Nom de la phase (ex: Étude de sol)"
                  className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="date"
                    value={item.start_date}
                    onChange={(e) => update(i, 'start_date', e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
                  />
                  <input
                    type="date"
                    value={item.end_date}
                    onChange={(e) => update(i, 'end_date', e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
                  />
                </div>
              </div>
              <textarea
                value={item.description_fr}
                onChange={(e) => update(i, 'description_fr', e.target.value)}
                placeholder="Description de la phase..."
                rows={2}
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 resize-none"
              />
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
