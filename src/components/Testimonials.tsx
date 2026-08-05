import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { REVIEWS } from '../data/restaurantData';

interface TestimonialsProps {
  isDarkTheme: boolean;
}

export const Testimonials: React.FC<TestimonialsProps> = ({ isDarkTheme }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % REVIEWS.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  };

  const currentReview = REVIEWS[currentIndex];

  return (
    <section className={`py-28 px-4 sm:px-6 lg:px-8 transition-colors duration-700 relative overflow-hidden ${
      isDarkTheme ? 'bg-[#0b0c10] text-white' : 'bg-[#faf8f5] text-[#12141d]'
    }`}>
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#d4af37]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10 flex flex-col items-center text-center gap-8">
        <Quote className="w-16 h-16 text-[#d4af37]/40" />

        <AnimatePresence mode="wait">
          <motion.div
            key={currentReview.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center gap-6"
          >
            {/* Stars */}
            <div className="flex items-center gap-1 text-[#d4af37]">
              {[...Array(currentReview.rating)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-[#d4af37]" />
              ))}
            </div>

            {/* Quote text */}
            <blockquote className="font-serif text-2xl sm:text-4xl italic font-medium leading-relaxed max-w-3xl">
              "{currentReview.quote}"
            </blockquote>

            {/* Author details */}
            <div className="flex items-center gap-4 mt-2">
              <img
                src={currentReview.avatar}
                alt={currentReview.author}
                className="w-14 h-14 rounded-full object-cover border-2 border-[#d4af37]"
              />
              <div className="text-left">
                <p className="font-bold text-lg">{currentReview.author}</p>
                <p className="text-xs text-[#d4af37] font-semibold">{currentReview.role}</p>
                <p className="text-[10px] text-slate-400">{currentReview.source} • {currentReview.date}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Controls */}
        <div className="flex items-center gap-4 mt-6">
          <button
            onClick={handlePrev}
            className="p-3 rounded-full border border-slate-700 bg-black/40 text-slate-300 hover:text-[#d4af37] hover:border-[#d4af37] transition-colors"
            data-cursor="PREV"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="text-xs font-sans tracking-widest text-[#d4af37]">
            0{currentIndex + 1} / 0{REVIEWS.length}
          </span>
          <button
            onClick={handleNext}
            className="p-3 rounded-full border border-slate-700 bg-black/40 text-slate-300 hover:text-[#d4af37] hover:border-[#d4af37] transition-colors"
            data-cursor="NEXT"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};
