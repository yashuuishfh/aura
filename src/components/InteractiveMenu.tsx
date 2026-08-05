import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, Plus, Eye, Award, Sparkles } from 'lucide-react';
import { Dish, MenuCategory } from '../types';
import { FULL_MENU } from '../data/restaurantData';

interface InteractiveMenuProps {
  onAddToCart: (dish: Dish) => void;
  onOpen3DModal: (dish: Dish) => void;
  isDarkTheme: boolean;
}

export const InteractiveMenu: React.FC<InteractiveMenuProps> = ({
  onAddToCart,
  onOpen3DModal,
  isDarkTheme,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const categories: (MenuCategory | 'All')[] = [
    'All',
    'Starters',
    'Main Course',
    'Steak & Grill',
    'Handmade Pasta',
    'Desserts',
    'Signature Cocktails',
  ];

  const tags = ['GF', 'Vegan', 'Vegetarian', 'Organic', 'Chef Signature'];

  const filteredDishes = FULL_MENU.filter((dish) => {
    const matchesCategory = selectedCategory === 'All' || dish.category === selectedCategory;
    const matchesSearch =
      dish.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dish.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTag = !selectedTag || (dish.dietary && dish.dietary.includes(selectedTag as any));

    return matchesCategory && matchesSearch && matchesTag;
  });

  return (
    <section id="menu" className={`py-28 px-4 sm:px-6 lg:px-8 transition-colors duration-700 ${
      isDarkTheme ? 'bg-[#0b0c10] text-white' : 'bg-[#faf8f5] text-[#12141d]'
    }`}>
      <div className="max-w-7xl mx-auto flex flex-col gap-10">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 text-[#d4af37] text-xs font-bold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Gastronomy Browser</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight">
            The Complete AURA Menu
          </h2>
          <p className="font-sans text-xs sm:text-sm text-slate-400 mt-2">
            Explore our seasonal creations crafted with precision, passion, and artistic flair.
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-white/10 pb-6">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar w-full md:w-auto py-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#d4af37] text-black shadow-lg shadow-[#d4af37]/30'
                    : isDarkTheme
                    ? 'bg-[#12141d] text-slate-300 border border-slate-800 hover:border-[#d4af37]'
                    : 'bg-white text-slate-700 border border-slate-300 hover:border-[#d4af37]'
                }`}
                data-cursor="FILTER"
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search dishes or ingredients..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-10 pr-4 py-2.5 rounded-full text-xs border outline-none transition-colors ${
                isDarkTheme
                  ? 'bg-[#12141d] border-slate-800 text-white focus:border-[#d4af37]'
                  : 'bg-white border-slate-300 text-slate-900 focus:border-[#d4af37]'
              }`}
            />
          </div>
        </div>

        {/* Dietary Tag Filter */}
        <div className="flex items-center gap-2 flex-wrap text-xs">
          <span className="text-slate-400 font-medium">Filter Dietary:</span>
          {tags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
              className={`px-3 py-1 rounded-md text-[11px] font-bold uppercase transition-all ${
                selectedTag === tag
                  ? 'bg-[#d4af37] text-black'
                  : 'bg-black/30 border border-white/10 text-slate-400 hover:text-white'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredDishes.map((dish, idx) => (
              <motion.div
                key={dish.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                whileHover={{ y: -6 }}
                className={`rounded-3xl p-5 border transition-all duration-300 flex flex-col justify-between group shadow-xl ${
                  isDarkTheme
                    ? 'bg-[#12141d] border-slate-800 hover:border-[#d4af37] hover:shadow-[0_15px_30px_rgba(212,175,55,0.15)]'
                    : 'bg-white border-slate-200 hover:border-[#d4af37] hover:shadow-[0_15px_30px_rgba(180,140,40,0.15)]'
                }`}
              >
                <div>
                  {/* Food Image */}
                  <div className="relative h-48 w-full rounded-2xl overflow-hidden mb-4">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-[#d4af37] border border-[#d4af37]/30">
                      ${dish.price}
                    </div>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="font-serif text-2xl font-bold leading-snug group-hover:text-[#d4af37] transition-colors">
                    {dish.name}
                  </h3>
                  <p className="text-xs text-[#d4af37] font-medium italic mt-0.5">{dish.subtitle}</p>
                  <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                    {dish.description}
                  </p>
                </div>

                {/* Bottom Action Bar */}
                <div className="flex items-center justify-between gap-3 pt-4 border-t border-white/10 mt-4">
                  <button
                    onClick={() => onOpen3DModal(dish)}
                    className="p-2.5 rounded-full border border-slate-700 hover:border-[#d4af37] text-slate-300 hover:text-[#d4af37] transition-colors"
                    title="View in 3D"
                  >
                    <Eye className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => onAddToCart(dish)}
                    className="flex-1 py-2.5 rounded-full bg-gradient-to-r from-[#d4af37] via-[#fce080] to-[#b48c28] text-[#0b0c10] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-md hover:scale-102 active:scale-98 transition-all"
                    data-cursor="ADD"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add to Bag</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
