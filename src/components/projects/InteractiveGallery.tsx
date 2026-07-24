'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import SafeImage from '@/components/ui/SafeImage';
import { Expand } from 'lucide-react';
import Lightbox from './Lightbox';

interface GalleryMedia {
  id: string;
  src: string;
  alt: string;
  type?: 'image' | 'video';
  width: number;
  height: number;
  isCover?: boolean;
}

interface InteractiveGalleryProps {
  media: GalleryMedia[];
}

export default function InteractiveGallery({ media }: InteractiveGalleryProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  if (!media.length) return null;

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const aspectRatioClass = (index: number) => {
    if (index === 0) return 'md:col-span-2 md:row-span-2 aspect-square';
    if (index % 3 === 0) return 'aspect-[4/3]';
    if (index % 3 === 1) return 'aspect-square';
    return 'aspect-[3/4]';
  };

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 auto-rows-auto">
        {media.slice(0, 6).map((item, idx) => (
          <motion.button
            key={item.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            onClick={() => openLightbox(idx)}
            className={`relative group rounded-xl overflow-hidden bg-slate-100 ${aspectRatioClass(idx)}`}
          >
            <SafeImage
              src={item.src}
              alt={item.alt}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              sizes="(max-width: 768px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/40 transition-all duration-300" />
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="p-2 bg-white/20 backdrop-blur-md rounded-full">
                <Expand className="w-5 h-5 text-white" />
              </div>
            </div>
            {item.isCover && (
              <span className="absolute top-3 left-3 px-2 py-1 bg-orange-500 text-white text-xs font-bold rounded-md">
                Une
              </span>
            )}
          </motion.button>
        ))}
      </div>

      {media.length > 6 && (
        <div className="mt-6 text-center">
          <button
            onClick={() => openLightbox(0)}
            className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition-colors"
          >
            Voir toutes les photos ({media.length})
          </button>
        </div>
      )}

      <Lightbox
        media={media.map((m) => ({
          src: m.src,
          alt: m.alt,
          type: m.type,
          width: m.width,
          height: m.height,
        }))}
        initialIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
      />
    </>
  );
}
