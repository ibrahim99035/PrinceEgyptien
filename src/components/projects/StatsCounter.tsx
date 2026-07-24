'use client';

import { useEffect, useState, useRef } from 'react';
import { useInView } from 'framer-motion';
import { Maximize, Calendar, HardHat, CheckCircle2, Ruler, Weight, Building2, Users } from 'lucide-react';

const iconMap: Record<string, React.ElementType> = {
  Maximize, Calendar, HardHat, CheckCircle2, Ruler, Weight, Building2, Users,
};

export default function StatsCounter({ stat }: { stat: { id: number; label: string; value: number; unit: string | null; icon: string } }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const hasAnimated = useRef(false);

  const Icon = iconMap[stat.icon] || CheckCircle2;

  useEffect(() => {
    if (isInView && !hasAnimated.current) {
      hasAnimated.current = true;
      let start = 0;
      const end = stat.value;
      const duration = 2000;
      const increment = end / (duration / 16);
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [isInView, stat.value]);

  return (
    <div
      ref={ref}
      className="flex flex-col items-center justify-center p-8 bg-white rounded-2xl border border-slate-200 hover:border-orange-500/30 shadow-md hover:shadow-xl transition-all duration-300 group"
    >
      <div className="w-14 h-14 bg-gradient-to-br from-orange-500/10 to-amber-500/10 rounded-2xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
        <Icon className="w-7 h-7 text-orange-500" />
      </div>
      <div className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-2 font-heading">
        {count.toLocaleString('fr-FR')}
        {stat.unit && <span className="text-2xl text-slate-400 ml-1">{stat.unit}</span>}
      </div>
      <div className="text-sm font-bold text-slate-500 uppercase tracking-wider text-center">
        {stat.label}
      </div>
    </div>
  );
}
