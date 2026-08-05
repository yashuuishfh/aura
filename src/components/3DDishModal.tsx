import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Plus, Wine, Award, Check } from 'lucide-react';
import { Dish } from '../types';
import { ThreeDishViewer } from './ThreeDishViewer';

interface DishModalProps {
  dish: Dish | null;
  onClose: () => void;
  onAddToCart: (dish: Dish) => void;
  isDarkTheme: boolean;
}

export const DishModal: React.FC<DishModalProps> = ({ dish, onClose, onAddToCart, isDarkTheme }) => {
  const [added, setAdded] = React.useState(false);

  if (!dish) return null;

  const handleAdd = () => {
    onAddToCart(dish);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className={`relative z-10 w-full max-w-4xl rounded-3xl p-6 sm:p-8 border shadow-2xl overflow-hidden my-auto ${
            isDarkTheme
              ? 'bg-[#12141d] border-[#d4af37]/30 text-white'
              : 'bg-[#faf8f5] border-[#b48c28]/30 text-[#12141d]'
          }`}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full border border-slate-700 bg-black/40 text-slate-300 hover:text-white hover:border-[#d4af37] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left 3D Canvas */}
            <div className="lg:col-span-7">
              <ThreeDishViewer dish={dish} isDarkTheme={isDarkTheme} />
              <p className="text-[10px] uppercase tracking-widest text-center text-[#d4af37] mt-2">
                Drag to rotate 360° in 3D • Scroll to zoom
              </p>
            </div>

            {/* Right Information */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#d4af37] px-3 py-1 rounded-full border border-[#d4af37]/30 bg-[#d4af37]/10 inline-block mb-3">
                  {dish.category}
                </span>
                <h2 className="font-serif text-3xl font-bold leading-tight">{dish.name}</h2>
                <p className="font-serif italic text-sm text-[#d4af37] mt-1">{dish.subtitle}</p>
                <p className="text-3xl font-serif font-bold gold-gradient-text mt-3">${dish.price}</p>
              </div>

              <p className="text-xs sm:text-sm leading-relaxed opacity-90">{dish.longStory || dish.description}</p>

              {/* Sommelier Pairing */}
              {dish.sommelierPairing && (
                <div className="p-3.5 rounded-2xl bg-[#d4af37]/10 border border-[#d4af37]/30 text-xs">
                  <div className="flex items-center gap-2 font-bold text-[#fce080] mb-1">
                    <Wine className="w-4 h-4 text-[#d4af37]" />
                    <span>Sommelier Wine Recommendation:</span>
                  </div>
                  <p className="font-bold">{dish.sommelierPairing.wine} ({dish.sommelierPairing.vintage})</p>
                  <p className="text-[11px] opacity-80 mt-0.5">{dish.sommelierPairing.tastingNote}</p>
                </div>
              )}

              {/* Action Button */}
              <button
                onClick={handleAdd}
                className="w-full py-4 rounded-full bg-gradient-to-r from-[#d4af37] via-[#fce080] to-[#b48c28] text-[#0b0c10] font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg hover:scale-105 active:scale-95 transition-all"
              >
                {added ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Order</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" />
                    <span>Add to Order — ${dish.price}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
