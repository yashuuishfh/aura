import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Plus, Eye, Sparkles, Check, Flame, Clock, Award } from 'lucide-react';
import { Dish, DiningCategory } from '../types';
import { HERO_DISHES } from '../data/restaurantData';

interface HeroArcCarouselProps {
  onAddToCart: (dish: Dish) => void;
  onOpen3DModal: (dish: Dish) => void;
  onOpenReservation: () => void;
  isDarkTheme: boolean;
}

export const HeroArcCarousel: React.FC<HeroArcCarouselProps> = ({
  onAddToCart,
  onOpen3DModal,
  onOpenReservation,
  isDarkTheme,
}) => {
  const [activeCategory, setActiveCategory] = useState<DiningCategory>('Lunch');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAdded, setIsAdded] = useState(false);
  const [rotationDegree, setRotationDegree] = useState(0);

  // Filter dishes by active category or fallback to all hero dishes
  const filteredDishes = HERO_DISHES;

  const currentDish = filteredDishes[currentIndex % filteredDishes.length];

  const categories: DiningCategory[] = ['Breakfast', 'Lunch', 'Dinner', 'Late Night', 'Chef Tasting'];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % filteredDishes.length);
    setRotationDegree((prev) => prev - 60);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + filteredDishes.length) % filteredDishes.length);
    setRotationDegree((prev) => prev + 60);
  };

  const handleSelectDish = (index: number) => {
    setCurrentIndex(index);
    setRotationDegree(index * -60);
  };

  const handleAddToCart = () => {
    onAddToCart(currentDish);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1800);
  };

  return (
    <section
      id="hero-section"
      className={`relative min-h-screen w-full flex flex-col justify-between pt-24 pb-12 overflow-hidden transition-colors duration-700 ${
        isDarkTheme
          ? 'bg-gradient-to-b from-[#0b0c10] via-[#12141d] to-[#0b0c10] text-white'
          : 'bg-gradient-to-b from-[#f9f6f0] via-[#f3ede2] to-[#faf8f5] text-[#1c1d21]'
      }`}
    >
      {/* Background Soft Organic Arch Overlay (as seen in video) */}
      <div
        className={`absolute top-0 right-0 w-full md:w-[65%] h-[85%] rounded-b-[100%] pointer-events-none transition-all duration-700 ${
          isDarkTheme
            ? 'bg-gradient-to-b from-[#181a26]/40 to-[#0e1019]/10 border-b border-[#d4af37]/10'
            : 'bg-gradient-to-b from-[#ebdccb]/60 to-[#f5ebd8]/20 border-b border-[#cca348]/20'
        }`}
      />

      {/* Subtle floating ambient particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/5 w-72 h-72 rounded-full bg-[#d4af37]/5 blur-[100px] animate-pulse-glow" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 rounded-full bg-[#fce080]/5 blur-[120px] animate-pulse-glow" />
      </div>

      {/* Top Dining Category Navigation */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex items-center justify-center md:justify-start gap-6 sm:gap-10 border-b border-black/10 dark:border-white/10 pb-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`relative text-xs sm:text-sm font-sans tracking-widest uppercase py-1 transition-all duration-300 font-semibold ${
                activeCategory === cat
                  ? 'text-[#d4af37]'
                  : isDarkTheme
                  ? 'text-slate-400 hover:text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {cat}
              {activeCategory === cat && (
                <motion.div
                  layoutId="activeCategoryDot"
                  className="absolute -bottom-[17px] left-0 right-0 h-0.5 bg-[#d4af37] shadow-[0_0_10px_#d4af37]"
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Hero Core Section Layout */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[580px]">
        {/* Left Side: Dish Details & Story */}
        <div className="lg:col-span-5 flex flex-col justify-center gap-6 order-2 lg:order-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentDish.id}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -25 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="flex flex-col gap-4"
            >
              {/* Price Tag */}
              <div className="flex items-center gap-3">
                <span className="font-serif text-4xl sm:text-5xl font-bold gold-gradient-text tracking-tight">
                  ${currentDish.price}
                </span>
                <span className="text-xs font-sans tracking-widest uppercase px-3 py-1 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 text-[#d4af37]">
                  {currentDish.category}
                </span>
              </div>

              {/* Title & Subtitle */}
              <div>
                <h1 className={`font-serif text-3xl sm:text-5xl font-bold leading-tight tracking-tight ${
                  isDarkTheme ? 'text-white' : 'text-[#15171e]'
                }`}>
                  {currentDish.name}
                </h1>
                <p className="font-sans text-xs sm:text-sm tracking-wide text-[#d4af37] mt-1 font-medium italic">
                  {currentDish.subtitle}
                </p>
              </div>

              {/* Description */}
              <p className={`text-xs sm:text-sm leading-relaxed ${
                isDarkTheme ? 'text-slate-300' : 'text-slate-700'
              }`}>
                {currentDish.description}
              </p>

              {/* Quick Info Badges */}
              <div className="flex flex-wrap items-center gap-4 text-xs">
                {currentDish.calories && (
                  <div className="flex items-center gap-1.5 opacity-80">
                    <Flame className="w-3.5 h-3.5 text-amber-500" />
                    <span>{currentDish.calories} kcal</span>
                  </div>
                )}
                {currentDish.prepTime && (
                  <div className="flex items-center gap-1.5 opacity-80">
                    <Clock className="w-3.5 h-3.5 text-emerald-500" />
                    <span>{currentDish.prepTime} prep</span>
                  </div>
                )}
                {currentDish.rating && (
                  <div className="flex items-center gap-1.5 opacity-80">
                    <Award className="w-3.5 h-3.5 text-[#d4af37]" />
                    <span>{currentDish.rating} ★ ({currentDish.reviewsCount} reviews)</span>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-4 pt-4">
                <button
                  onClick={handleAddToCart}
                  className="px-7 py-3.5 rounded-full bg-gradient-to-r from-[#d4af37] via-[#fce080] to-[#b48c28] text-[#0b0c10] font-bold text-xs uppercase tracking-widest flex items-center gap-2 shadow-[0_8px_25px_rgba(212,175,55,0.35)] hover:scale-105 active:scale-95 transition-all duration-300"
                  data-cursor="ADD"
                >
                  {isAdded ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Added to Bag</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" />
                      <span>Add to Order</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => onOpen3DModal(currentDish)}
                  className={`px-6 py-3.5 rounded-full border transition-all duration-300 flex items-center gap-2 text-xs font-bold uppercase tracking-widest ${
                    isDarkTheme
                      ? 'border-slate-700 bg-[#181a24]/60 text-white hover:border-[#d4af37]'
                      : 'border-slate-300 bg-white text-slate-800 hover:border-[#d4af37]'
                  }`}
                  data-cursor="INSPECT 3D"
                >
                  <Eye className="w-4 h-4 text-[#d4af37]" />
                  <span>3D View</span>
                </button>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Nav Controls (Bottom Left Arrows like video) */}
          <div className="flex items-center gap-4 pt-4">
            <button
              onClick={handlePrev}
              className={`p-3 rounded-full border transition-all duration-300 ${
                isDarkTheme
                  ? 'border-slate-800 bg-[#12141d]/80 text-white hover:border-[#d4af37] hover:bg-[#d4af37]/20'
                  : 'border-slate-300 bg-white text-slate-800 hover:border-[#d4af37] hover:bg-[#d4af37]/20'
              }`}
              data-cursor="PREV"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-xs font-sans tracking-widest text-[#d4af37] font-semibold">
              0{currentIndex + 1} / 0{filteredDishes.length}
            </span>
            <button
              onClick={handleNext}
              className={`p-3 rounded-full border transition-all duration-300 ${
                isDarkTheme
                  ? 'border-slate-800 bg-[#12141d]/80 text-white hover:border-[#d4af37] hover:bg-[#d4af37]/20'
                  : 'border-slate-300 bg-white text-slate-800 hover:border-[#d4af37] hover:bg-[#d4af37]/20'
              }`}
              data-cursor="NEXT"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Right Side: Center revolving plate & semi-circle arc orbit (exact video design!) */}
        <div className="lg:col-span-7 relative flex items-center justify-center min-h-[420px] sm:min-h-[500px] order-1 lg:order-2">
          {/* Arc Trajectory Path (Dotted Arc Line) */}
          <svg
            className="absolute w-[320px] h-[320px] sm:w-[480px] sm:h-[480px] pointer-events-none opacity-40"
            viewBox="0 0 500 500"
          >
            <path
              d="M 50,250 A 200,200 0 0,1 450,250"
              fill="none"
              stroke="#d4af37"
              strokeWidth="2"
              strokeDasharray="6 8"
            />
          </svg>

          {/* Orbiting Dish Nodes on the Arc Trajectory */}
          <div className="absolute w-[320px] h-[320px] sm:w-[480px] sm:h-[480px] rounded-full pointer-events-none">
            {filteredDishes.map((dish, idx) => {
              // Calculate angle along top arch (-120deg to +120deg)
              const count = filteredDishes.length;
              const step = 200 / (count - 1); // Arc angle range
              const angleDeg = -100 + idx * step + rotationDegree;
              const angleRad = (angleDeg * Math.PI) / 180;
              const radius = 210; // radius in px

              const x = 240 + radius * Math.cos(angleRad);
              const y = 240 + radius * Math.sin(angleRad);

              const isSelected = idx === currentIndex;

              return (
                <div
                  key={dish.id}
                  onClick={() => handleSelectDish(idx)}
                  style={{
                    left: `${x}px`,
                    top: `${y}px`,
                  }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 pointer-events-auto cursor-pointer transition-all duration-500 z-30 ${
                    isSelected ? 'scale-125 z-40' : 'scale-90 opacity-70 hover:opacity-100 hover:scale-110'
                  }`}
                  data-cursor="SELECT"
                >
                  <div className={`relative w-12 h-12 sm:w-16 sm:h-16 rounded-full p-1 border-2 transition-all duration-300 shadow-xl ${
                    isSelected
                      ? 'border-[#d4af37] bg-[#d4af37]/20 shadow-[0_0_20px_rgba(212,175,55,0.6)]'
                      : 'border-slate-400/50 bg-black/40 hover:border-[#d4af37]'
                  }`}>
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="w-full h-full object-cover rounded-full shadow-md"
                    />
                    {isSelected && (
                      <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-[#d4af37] rounded-full flex items-center justify-center text-[8px] text-black font-bold">
                        ✓
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Central Main Featured Plate */}
          <div className="relative z-10 w-[240px] h-[240px] sm:w-[360px] sm:h-[360px] flex items-center justify-center">
            {/* Glowing Backdrop Plate Halo */}
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#d4af37]/20 via-amber-300/10 to-transparent blur-2xl animate-pulse-glow" />

            <AnimatePresence mode="wait">
              <motion.div
                key={currentDish.id}
                initial={{ rotate: -90, scale: 0.7, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                exit={{ rotate: 90, scale: 0.7, opacity: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-full h-full flex items-center justify-center"
              >
                {/* Plate Edge Outer Frame */}
                <div className="absolute inset-2 sm:inset-4 rounded-full border-8 border-white/20 dark:border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.4)] pointer-events-none" />

                {/* Dish High Res Image */}
                <img
                  src={currentDish.image}
                  alt={currentDish.name}
                  className="w-[85%] h-[85%] object-cover rounded-full shadow-2xl transition-transform duration-700 hover:scale-105"
                />

                {/* Interactive Ingredient Pin Callout Hotspots on Plate */}
                {currentDish.ingredients.slice(0, 3).map((ing, i) => (
                  <div
                    key={i}
                    style={{ left: `${ing.xPercent}%`, top: `${ing.yPercent}%` }}
                    className="absolute z-30 group cursor-pointer"
                  >
                    <span className="relative flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d4af37] opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-[#d4af37]"></span>
                    </span>
                    {/* Tooltip Card */}
                    <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 hidden group-hover:block w-40 p-2.5 rounded-xl glass-panel text-[11px] text-white shadow-2xl z-50">
                      <p className="font-bold text-[#fce080]">{ing.name}</p>
                      <p className="text-[10px] text-slate-300 mt-0.5 leading-tight">{ing.description}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Bottom Floating Stats Banner */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mt-6">
        <div className={`p-4 rounded-2xl flex flex-wrap items-center justify-between gap-6 border transition-colors ${
          isDarkTheme ? 'bg-[#12141d]/70 border-slate-800 text-slate-300' : 'bg-white/80 border-slate-200 text-slate-800'
        }`}>
          <div className="flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-[#d4af37]" />
            <span className="text-xs font-sans font-medium">3 Michelin Star Culinary Excellence & Modern Web Artistry</span>
          </div>
          <div className="flex items-center gap-6 text-xs font-sans">
            <div>
              <span className="font-bold text-[#d4af37] block text-sm">100%</span>
              <span className="text-[10px] uppercase tracking-wider text-slate-400">Organic Farm Sourced</span>
            </div>
            <div className="h-6 w-px bg-slate-700/30" />
            <div>
              <span className="font-bold text-[#d4af37] block text-sm">45 Min</span>
              <span className="text-[10px] uppercase tracking-wider text-slate-400">Fresh Preparation</span>
            </div>
            <div className="h-6 w-px bg-slate-700/30" />
            <button
              onClick={onOpenReservation}
              className="text-[#d4af37] font-bold text-xs uppercase tracking-widest hover:underline flex items-center gap-1"
            >
              Book Table &rarr;
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
