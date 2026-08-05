import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Wine, Award, Plus, Eye, Flame, Scale } from 'lucide-react';
import { Dish } from '../types';
import { HERO_DISHES } from '../data/restaurantData';

interface SignatureShowcaseProps {
  onAddToCart: (dish: Dish) => void;
  onOpen3DModal: (dish: Dish) => void;
  isDarkTheme: boolean;
}

export const SignatureShowcase: React.FC<SignatureShowcaseProps> = ({
  onAddToCart,
  onOpen3DModal,
  isDarkTheme,
}) => {
  // Select 2 showcase items (e.g. Wagyu Ribeye & Truffle Tagliolini)
  const showcaseDishes = [HERO_DISHES[3], HERO_DISHES[2]];

  return (
    <section id="signatures" className={`py-28 px-4 sm:px-6 lg:px-8 transition-colors duration-700 ${
      isDarkTheme ? 'bg-[#0b0c10] text-white' : 'bg-[#f5ebd8]/30 text-[#12141d]'
    }`}>
      <div className="max-w-7xl mx-auto flex flex-col gap-28">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 text-[#d4af37] text-xs font-bold uppercase tracking-widest mb-4">
            <Award className="w-3.5 h-3.5" />
            <span>Apple-Grade Culinary Precision</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight">
            Flagship Culinary Masterpieces
          </h2>
          <p className="font-sans text-xs sm:text-sm text-slate-400 mt-3">
            Explored in microscopic detail. Designed with mathematical balance and cooked to absolute perfection.
          </p>
        </div>

        {/* Showcase Items */}
        {showcaseDishes.map((dish, idx) => {
          const isEven = idx % 2 === 0;

          return (
            <motion.div
              key={dish.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.7 }}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center p-8 sm:p-12 rounded-3xl border shadow-2xl relative overflow-hidden ${
                isDarkTheme
                  ? 'bg-gradient-to-br from-[#12141d] via-[#161824] to-[#0d0f17] border-[#d4af37]/30'
                  : 'bg-white border-[#b48c28]/30'
              }`}
            >
              {/* Image side */}
              <div className={`lg:col-span-6 relative flex items-center justify-center ${isEven ? 'order-1' : 'order-1 lg:order-2'}`}>
                <div className="relative w-full max-w-md aspect-square rounded-full flex items-center justify-center p-4">
                  <div className="absolute inset-0 rounded-full bg-[#d4af37]/10 blur-3xl animate-pulse-glow" />
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover rounded-full shadow-2xl border-4 border-[#d4af37]/30 transition-transform duration-700 hover:scale-105"
                  />
                  {/* Callout Hotspot Pins */}
                  {dish.ingredients.slice(0, 3).map((ing, i) => (
                    <div
                      key={i}
                      style={{ left: `${ing.xPercent}%`, top: `${ing.yPercent}%` }}
                      className="absolute z-20 group cursor-pointer"
                    >
                      <div className="w-3.5 h-3.5 rounded-full bg-[#d4af37] border-2 border-white shadow-lg animate-bounce" />
                      <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 hidden group-hover:block w-44 p-2.5 rounded-xl bg-black/90 text-white text-[11px] shadow-2xl z-50 border border-[#d4af37]">
                        <p className="font-bold text-[#fce080]">{ing.name}</p>
                        <p className="text-[10px] text-slate-300 mt-0.5">{ing.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Text side */}
              <div className={`lg:col-span-6 flex flex-col gap-6 ${isEven ? 'order-2' : 'order-2 lg:order-1'}`}>
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#d4af37]">
                    Signature Course 0{idx + 1}
                  </span>
                  <h3 className="font-serif text-3xl sm:text-4xl font-bold leading-tight mt-1">
                    {dish.name}
                  </h3>
                  <p className="font-serif italic text-sm text-[#d4af37] mt-1">{dish.subtitle}</p>
                  <p className="text-3xl font-serif font-bold gold-gradient-text mt-3">${dish.price}</p>
                </div>

                <p className="text-xs sm:text-sm leading-relaxed opacity-90">{dish.longStory || dish.description}</p>

                {/* Macros Breakdown */}
                {dish.macros && (
                  <div className="grid grid-cols-3 gap-3 p-3.5 rounded-2xl bg-black/30 border border-white/10 text-center text-xs">
                    <div>
                      <span className="text-[10px] uppercase text-slate-400 block">Protein</span>
                      <span className="font-bold text-[#d4af37]">{dish.macros.protein}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase text-slate-400 block">Carbs</span>
                      <span className="font-bold text-[#d4af37]">{dish.macros.carbs}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase text-slate-400 block">Fats</span>
                      <span className="font-bold text-[#d4af37]">{dish.macros.fats}</span>
                    </div>
                  </div>
                )}

                {/* Sommelier Pairing */}
                {dish.sommelierPairing && (
                  <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-[#d4af37]/10 border border-[#d4af37]/30 text-xs">
                    <Wine className="w-5 h-5 text-[#d4af37] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-[#fce080]">{dish.sommelierPairing.wine} ({dish.sommelierPairing.vintage})</p>
                      <p className="text-[11px] opacity-80 mt-0.5">{dish.sommelierPairing.tastingNote}</p>
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    onClick={() => onAddToCart(dish)}
                    className="px-7 py-3 rounded-full bg-gradient-to-r from-[#d4af37] via-[#fce080] to-[#b48c28] text-[#0b0c10] font-bold text-xs uppercase tracking-widest flex items-center gap-2 shadow-lg hover:scale-105 active:scale-95 transition-all"
                    data-cursor="ORDER"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Order Signature Dish</span>
                  </button>

                  <button
                    onClick={() => onOpen3DModal(dish)}
                    className="px-6 py-3 rounded-full border border-[#d4af37]/40 text-xs font-bold uppercase tracking-widest flex items-center gap-2 hover:bg-[#d4af37]/10 transition-colors"
                    data-cursor="INSPECT 3D"
                  >
                    <Eye className="w-4 h-4 text-[#d4af37]" />
                    <span>Launch 3D Inspection</span>
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
