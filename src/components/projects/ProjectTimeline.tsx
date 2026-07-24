'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Calendar } from 'lucide-react';

interface TimelinePhase {
  id: string;
  label: string;
  order: number;
  startDate?: string;
  endDate?: string;
  description?: string;
}

interface ProjectTimelineProps {
  phases: TimelinePhase[];
}

export default function ProjectTimeline({ phases }: ProjectTimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  if (!phases.length) return null;

  return (
    <div ref={containerRef} className="relative py-12">
      {/* Progress line */}
      <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-slate-200 -translate-x-1/2" />
      <motion.div
        className="absolute left-8 md:left-1/2 top-0 w-0.5 bg-gradient-to-b from-orange-500 to-amber-500 -translate-x-1/2"
        style={{ height: lineHeight }}
      />

      <div className="space-y-16">
        {phases.map((phase, idx) => {
          const isLeft = idx % 2 === 0;

          return (
            <motion.div
              key={phase.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`relative flex flex-col md:flex-row items-start gap-8 ${
                isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Dot */}
              <div className="absolute left-8 md:left-1/2 w-5 h-5 bg-white border-4 border-orange-500 rounded-full -translate-x-1/2 z-10 mt-2 shadow-md" />

              {/* Content */}
              <div className={`ml-16 md:ml-0 md:w-[calc(50%-40px)] ${isLeft ? 'md:pr-8 md:text-right' : 'md:pl-8'}`}>
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-lg hover:shadow-xl transition-shadow">
                  <div className="flex items-center gap-2 text-sm text-slate-500 mb-3 font-medium">
                    <Calendar className="w-4 h-4 text-orange-500" />
                    <span>
                      {phase.startDate && new Date(phase.startDate).toLocaleDateString('fr-FR', { month: 'short', year: 'numeric' })}
                      {phase.endDate && ` - ${new Date(phase.endDate).toLocaleDateString('fr-FR', { month: 'short', year: 'numeric' })}`}
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 mb-2">{phase.label}</h4>
                  {phase.description && (
                    <p className="text-slate-600 text-sm">{phase.description}</p>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
