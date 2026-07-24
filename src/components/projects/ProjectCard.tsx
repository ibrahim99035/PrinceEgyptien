'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import SafeImage from '@/components/ui/SafeImage';
import { MapPin, Calendar, ArrowUpRight } from 'lucide-react';

interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  location: string;
  year: number;
  imageUrl: string;
  scopeSummary: string;
}

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link
        href={`/realisations/${project.slug}`}
        className="group block relative rounded-2xl overflow-hidden bg-white border border-slate-200 hover:border-orange-500/50 shadow-md hover:shadow-2xl transition-all duration-500"
      >
        {/* Image */}
        <div className="relative w-full aspect-[4/3] overflow-hidden bg-slate-100">
          <SafeImage
            src={project.imageUrl}
            alt={project.title}
            fill
            className="object-cover transition-all duration-700 ease-out group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />

          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Badge */}
          <div className="absolute top-4 left-4 z-10">
            <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider bg-slate-900/80 backdrop-blur-sm text-white rounded-full border border-white/10 shadow-lg">
              {project.category}
            </span>
          </div>

          {/* Hover icon */}
          <div className="absolute top-4 right-4 w-9 h-9 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
            <ArrowUpRight className="w-4 h-4 text-white" />
          </div>
        </div>

        {/* Content */}
        <div className="p-6 relative z-10">
          <h3 className="text-xl font-bold text-slate-900 group-hover:text-orange-600 transition-colors duration-300 mb-3">
            {project.title}
          </h3>

          <div className="flex items-center gap-4 text-sm text-slate-500 font-medium mb-4">
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-orange-500" />
              <span>{project.location}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-orange-500" />
              <span>{project.year}</span>
            </div>
          </div>

          {/* Slide-up reveal on hover */}
          <div className="overflow-hidden max-h-0 group-hover:max-h-24 transition-all duration-500 ease-in-out">
            <p className="text-slate-600 text-sm leading-relaxed mb-3">
              {project.scopeSummary}
            </p>
            <span className="inline-flex items-center text-sm font-bold text-orange-500 group-hover:gap-2 transition-all">
              Voir le projet
              <ArrowUpRight className="w-4 h-4 ml-1 opacity-0 group-hover:opacity-100 transition-all -translate-y-1 group-hover:translate-y-0" />
            </span>
          </div>
        </div>

        {/* Bottom accent line */}
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-orange-500 to-amber-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
      </Link>
    </motion.div>
  );
}
