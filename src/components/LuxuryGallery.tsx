import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Maximize2, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/restaurantData';
import { GalleryItem } from '../types';

interface LuxuryGalleryProps {
  isDarkTheme: boolean;
}

export const LuxuryGallery: React.FC<LuxuryGalleryProps> = ({ isDarkTheme }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [lightboxImage, setLightboxImage] = useState<GalleryItem | null>(null);

  const categories = ['All', 'Ambiance', 'Plated Art', 'Kitchen', 'Private Events', 'Cocktails'];

  const filteredItems = GALLERY_ITEMS.filter(
    (item) => activeCategory === 'All' || item.category === activeCategory
  );

  return (
    <section id="gallery" className={`py-28 px-4 sm:px-6 lg:px-8 transition-colors duration-700 ${
      isDarkTheme ? 'bg-[#090a0d] text-white' : 'bg-[#faf8f5] text-[#12141d]'
    }`}>
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 text-[#d4af37] text-xs font-bold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Visual Atmosphere</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight">
            The AURA Experience Gallery
          </h2>
          <p className="font-sans text-xs sm:text-sm text-slate-400 mt-2">
            Immerse yourself in our architectural spaces, culinary craft, and private dining cellars.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center justify-center gap-2 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                activeCategory === cat
                  ? 'bg-[#d4af37] text-black shadow-lg'
                  : 'bg-black/30 border border-white/10 text-slate-300 hover:border-[#d4af37]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                onClick={() => setLightboxImage(item)}
                className="relative rounded-3xl overflow-hidden group cursor-pointer border border-white/10 shadow-2xl h-72"
                data-cursor="EXPAND"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-[10px] uppercase tracking-widest text-[#d4af37] font-bold">
                    {item.category}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-white mt-1">{item.title}</h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {lightboxImage && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setLightboxImage(null)}
                className="fixed inset-0 bg-black/90 backdrop-blur-md"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="relative z-10 max-w-4xl max-h-[85vh] rounded-3xl overflow-hidden border border-[#d4af37]"
              >
                <button
                  onClick={() => setLightboxImage(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-white hover:bg-black"
                >
                  <X className="w-5 h-5" />
                </button>
                <img
                  src={lightboxImage.image}
                  alt={lightboxImage.title}
                  className="w-full h-full object-contain max-h-[80vh]"
                />
                <div className="p-4 bg-black/80 text-center">
                  <p className="font-serif text-xl font-bold text-white">{lightboxImage.title}</p>
                  <p className="text-xs text-[#d4af37] uppercase tracking-widest mt-0.5">
                    {lightboxImage.category}
                  </p>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
