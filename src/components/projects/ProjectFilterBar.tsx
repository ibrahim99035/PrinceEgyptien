'use client';

import React, { useState, useEffect } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { motion } from 'framer-motion';
import { createClient } from '@/lib/supabase/client';

const SORT_OPTIONS = [
  { id: 'recent', label: 'Plus récents' },
  { id: 'featured', label: 'À la une' },
  { id: 'alpha', label: 'Alphabétique' },
];

export default function ProjectFilterBar() {
  const [activeCat, setActiveCat] = useState('all');
  const [categories, setCategories] = useState<{ id: string; slug: string; label_fr: string }[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('recent');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const fetchCategories = async () => {
      const supabase = createClient();
      if (!supabase) return;
      const { data } = await supabase
        .from('project_categories')
        .select('id, slug, label_fr')
        .order('sort_order');
      if (data) setCategories(data);
    };
    fetchCategories();
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Rechercher un projet par nom, ville ou matériau..."
            className="w-full bg-white border border-slate-200 rounded-xl py-3.5 pl-12 pr-4 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all placeholder:text-slate-400 shadow-sm"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
        <div className="flex gap-2">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-white border border-slate-200 rounded-xl py-3.5 px-4 text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all shadow-sm"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center justify-center p-3.5 rounded-xl border transition-all shadow-sm ${
              showFilters
                ? 'bg-orange-500 border-orange-500 text-white'
                : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
            }`}
          >
            <SlidersHorizontal className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setActiveCat('all')}
          className={`relative px-4 py-2 rounded-xl text-sm font-bold transition-all ${
            activeCat === 'all'
              ? 'text-white'
              : 'text-slate-600 bg-white border border-slate-200 hover:border-slate-300 hover:text-slate-900'
          }`}
        >
          {activeCat === 'all' && (
            <motion.div
              layoutId="activePill"
              className="absolute inset-0 bg-slate-900 rounded-xl"
              transition={{ type: 'spring', bounce: 0.15, duration: 0.5 }}
            />
          )}
          <span className="relative z-10">Tous</span>
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCat(cat.slug)}
            className={`relative px-4 py-2 rounded-xl text-sm font-bold transition-all ${
              activeCat === cat.slug
                ? 'text-white'
                : 'text-slate-600 bg-white border border-slate-200 hover:border-slate-300 hover:text-slate-900'
            }`}
          >
            {activeCat === cat.slug && (
              <motion.div
                layoutId="activePill"
                className="absolute inset-0 bg-slate-900 rounded-xl"
                transition={{ type: 'spring', bounce: 0.15, duration: 0.5 }}
              />
            )}
            <span className="relative z-10">{cat.label_fr}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
