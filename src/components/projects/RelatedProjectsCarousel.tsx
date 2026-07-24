'use client';

import { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';

interface RelatedProject {
  slug: string;
  title: string;
  category: string;
  imageUrl: string;
}

interface RelatedProjectsCarouselProps {
  projects: RelatedProject[];
}

export default function RelatedProjectsCarousel({ projects }: RelatedProjectsCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  if (!projects.length) return null;

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const scrollAmount = 350;
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -scrollAmount : scrollAmount,
      behavior: 'smooth',
    });
  };

  return (
    <div className="relative">
      <div
        ref={scrollRef}
        className="flex overflow-x-auto gap-6 scrollbar-hide snap-x snap-mandatory pb-4"
      >
        {projects.map((project) => (
          <Link
            key={project.slug}
            href={`/realisations/${project.slug}`}
            className="group shrink-0 w-[300px] snap-start"
          >
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-4">
              <Image
                src={project.imageUrl}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="300px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <span className="text-xs font-bold text-orange-400 uppercase tracking-wider">
                  {project.category}
                </span>
                <h3 className="text-lg font-bold text-white mt-1">{project.title}</h3>
              </div>
              <div className="absolute top-4 right-4 w-8 h-8 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <ArrowUpRight className="w-4 h-4 text-white" />
              </div>
            </div>
          </Link>
        ))}
      </div>

      {projects.length > 2 && (
        <div className="flex justify-end gap-3 mt-4">
          <button
            onClick={() => scroll('left')}
            className="p-2 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors shadow-sm"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-5 h-5 text-slate-600" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="p-2 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors shadow-sm"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-5 h-5 text-slate-600" />
          </button>
        </div>
      )}
    </div>
  );
}
