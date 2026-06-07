/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Maximize2, X, ChevronLeft, ChevronRight, Eye } from 'lucide-react';
import { GALLERY_IMAGES } from '../data';

export default function PropertyGallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = ['All', 'Interior Photos', 'Premium Villas', 'Luxury Apartments', 'Commercial Spaces'];

  const filteredImages = activeCategory === 'All'
    ? GALLERY_IMAGES
    : GALLERY_IMAGES.filter(img => img.category === activeCategory);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex(lightboxIndex === 0 ? filteredImages.length - 1 : lightboxIndex - 1);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex(lightboxIndex === filteredImages.length - 1 ? 0 : lightboxIndex + 1);
  };

  return (
    <section id="gallery" className="py-24 bg-neutral-50 dark:bg-neutral-900/35 border-y border-neutral-100 dark:border-neutral-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Gallery Title Block */}
        <div className="text-center mb-12">
          <span className="text-xs font-mono font-bold tracking-[0.25em] text-amber-600 dark:text-amber-400 uppercase">
            AESTHETIC ESSENCE
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-serif text-neutral-900 dark:text-white tracking-tight">
            Architectural Masterpiece Showcase
          </h2>
          <p className="mt-3 text-neutral-500 dark:text-neutral-400 text-sm font-sans max-w-xl mx-auto">
            Glimpses into our pristine living layouts, materials alignment, and panoramic landscapes.
          </p>
          <div className="w-16 h-1 bg-amber-500 mt-4 mx-auto rounded" />
        </div>

        {/* Gallery Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4.5 py-1.5 text-xs font-mono uppercase tracking-widest transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'border-b-2 border-amber-500 text-amber-600 dark:text-amber-400 font-bold'
                  : 'text-neutral-500 hover:text-amber-500'
              }`}
            >
              {cat === 'All' ? 'All Framings' : cat.replace(' Photos', '')}
            </button>
          ))}
        </div>

        {/* Masonry Layout Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((image, idx) => (
            <motion.div
              key={idx}
              layout
              onClick={() => setLightboxIndex(idx)}
              className="group relative h-80 rounded-lg overflow-hidden bg-neutral-100 shadow-sm cursor-pointer border border-neutral-200/50 dark:border-neutral-900"
            >
              <img
                src={image.url}
                alt={image.title}
                className="w-full h-full object-cover transition-transform duration-750 ease-out group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              {/* Luxury dark glassmorphism mask overlay */}
              <div className="absolute inset-0 bg-neutral-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-350 flex flex-col justify-between p-6 z-10" />
              
              {/* Top magnifying icon */}
              <div className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur rounded-full text-white opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-[-10px] group-hover:translate-y-0">
                <Maximize2 className="h-4 w-4" />
              </div>

              {/* Bottom tag description text content */}
              <div className="absolute bottom-6 left-6 z-20 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-[10px] group-hover:translate-y-0">
                <span className="text-[9px] font-mono uppercase tracking-widest text-amber-400 mb-1 block font-bold">
                  {image.category}
                </span>
                <h4 className="font-serif text-base font-semibold">
                  {image.title}
                </h4>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Lightbox Overlay */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <div className="fixed inset-0 z-55 flex items-center justify-center bg-black/95">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0"
              onClick={() => setLightboxIndex(null)}
            />

            {/* Main Visual Frame */}
            <div className="relative max-w-5xl max-h-[85vh] px-4 z-10 flex flex-col items-center">
              
              {/* Close Handle button */}
              <button
                onClick={() => setLightboxIndex(null)}
                className="absolute -top-12 right-4 p-2 text-white/50 hover:text-white cursor-pointer transition-colors"
                aria-label="Close Lightbox"
              >
                <X className="h-6 w-6" />
              </button>

              <motion.img
                key={lightboxIndex}
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                src={filteredImages[lightboxIndex].url}
                alt={filteredImages[lightboxIndex].title}
                className="max-w-full max-h-[72vh] object-contain rounded-sm"
                referrerPolicy="no-referrer"
              />

              {/* Description tags centered beneath photo */}
              <div className="text-center mt-6 text-white max-w-lg">
                <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 block font-bold">
                  {filteredImages[lightboxIndex].category}
                </span>
                <h3 className="font-serif text-lg mt-1 font-semibold">
                  {filteredImages[lightboxIndex].title}
                </h3>
              </div>
            </div>

            {/* Left and Right slide triggers */}
            <button
              onClick={handlePrev}
              className="absolute left-6 p-3 rounded-full bg-white/5 text-white hover:bg-white/10 border border-white/10 z-10 cursor-pointer"
              aria-label="Previous Image"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              onClick={handleNext}
              className="absolute right-6 p-3 rounded-full bg-white/5 text-white hover:bg-white/10 border border-white/10 z-10 cursor-pointer"
              aria-label="Next Image"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
