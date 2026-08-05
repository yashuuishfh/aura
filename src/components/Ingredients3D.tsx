import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, MapPin, Layers, ChevronRight, X } from 'lucide-react';
import { FLOATING_INGREDIENTS } from '../data/restaurantData';
import { FloatingIngredient } from '../types';
import { CulinaryParticleCanvas, DustType } from './CulinaryParticleCanvas';

interface Ingredients3DProps {
  isDarkTheme: boolean;
}

export const Ingredients3D: React.FC<Ingredients3DProps> = ({ isDarkTheme }) => {
  const [selectedIngredient, setSelectedIngredient] = useState<FloatingIngredient | null>(null);
  const [activeDustType, setActiveDustType] = useState<DustType>('all');

  return (
    <section id="ingredients" className={`relative py-28 px-4 sm:px-6 lg:px-8 transition-colors duration-700 overflow-hidden ${
      isDarkTheme ? 'bg-[#090a0d] text-white' : 'bg-[#faf8f5] text-[#12141d]'
    }`}>
      {/* Interactive Canvas Culinary Particle Emitter */}
      <CulinaryParticleCanvas
        isDarkTheme={isDarkTheme}
        activeDustType={activeDustType}
        onDustTypeChange={(type) => setActiveDustType(type)}
      />

      {/* Background Decorative Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#d4af37]/5 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 text-[#d4af37] text-xs font-bold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Farm-to-Plate Purity</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight">
            Rare Ingredients. Unmatched Origin.
          </h2>
          <p className="font-sans text-xs sm:text-sm text-slate-400 mt-3 max-w-xl mx-auto">
            We partner with generational artisans across Italy, Japan, and Spain to source ingredients harvested at their absolute peak of flavor.
          </p>
        </div>

        {/* 3D Floating Ingredient Grid / Orbit Canvas */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {FLOATING_INGREDIENTS.map((ing, idx) => (
            <motion.div
              key={ing.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              onClick={() => setSelectedIngredient(ing)}
              className={`group cursor-pointer rounded-3xl p-6 border transition-all duration-500 relative overflow-hidden shadow-xl ${
                isDarkTheme
                  ? 'bg-[#12141d]/80 border-[#d4af37]/20 hover:border-[#d4af37] hover:shadow-[0_15px_35px_rgba(212,175,55,0.15)]'
                  : 'bg-white border-[#b48c28]/20 hover:border-[#b48c28] hover:shadow-[0_15px_35px_rgba(180,140,40,0.15)]'
              }`}
              data-cursor="INSPECT"
            >
              {/* Floating Ingredient Visual Frame */}
              <div className="relative h-48 w-full rounded-2xl overflow-hidden mb-5 flex items-center justify-center bg-gradient-to-b from-black/40 to-transparent">
                <motion.img
                  src={ing.image}
                  alt={ing.name}
                  className="w-36 h-36 object-cover rounded-full shadow-2xl transition-transform duration-700 group-hover:scale-110"
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4 + idx, repeat: Infinity, ease: 'easeInOut' }}
                />
                <span className="absolute top-3 right-3 text-[10px] font-sans font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-[#d4af37] border border-[#d4af37]/30">
                  {ing.dishesCount} Dishes
                </span>
              </div>

              {/* Title & Origin */}
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-2xl font-bold">{ing.name}</h3>
                  <div className="flex items-center gap-1 text-xs text-[#d4af37] mt-1 font-medium">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{ing.origin}</span>
                  </div>
                </div>
                <div className="p-2.5 rounded-full border border-[#d4af37]/30 text-[#d4af37] group-hover:bg-[#d4af37] group-hover:text-black transition-colors">
                  <ChevronRight className="w-4 h-4" />
                </div>
              </div>

              {/* Flavor Profile Tags */}
              <div className="flex flex-wrap gap-1.5 mt-4">
                {ing.flavorProfile.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-md bg-[#d4af37]/10 text-[#d4af37] border border-[#d4af37]/20"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Modal Story View when Ingredient is clicked */}
        <AnimatePresence>
          {selectedIngredient && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedIngredient(null)}
                className="fixed inset-0 bg-black/80 backdrop-blur-md"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className={`relative z-10 w-full max-w-2xl rounded-3xl p-6 sm:p-8 border shadow-2xl ${
                  isDarkTheme ? 'bg-[#12141d] border-[#d4af37] text-white' : 'bg-[#faf8f5] border-[#b48c28] text-black'
                }`}
              >
                <button
                  onClick={() => setSelectedIngredient(null)}
                  className="absolute top-4 right-4 p-2 rounded-full border border-slate-700 bg-black/40 text-slate-300 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="flex flex-col sm:flex-row gap-6 items-center">
                  <img
                    src={selectedIngredient.image}
                    alt={selectedIngredient.name}
                    className="w-40 h-40 object-cover rounded-2xl shadow-xl border-2 border-[#d4af37]"
                  />
                  <div>
                    <span className="text-xs font-bold uppercase text-[#d4af37]">Harvest Origin</span>
                    <h3 className="font-serif text-3xl font-bold">{selectedIngredient.name}</h3>
                    <p className="text-xs text-[#d4af37] font-semibold mt-0.5">{selectedIngredient.origin}</p>
                    <p className="text-xs sm:text-sm mt-3 opacity-90 leading-relaxed">
                      {selectedIngredient.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
