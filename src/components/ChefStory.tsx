import React from 'react';
import { motion } from 'motion/react';
import { Award, Sparkles, Volume2, Star, CheckCircle } from 'lucide-react';
import { soundManager } from '../utils/audioSynthesis';

interface ChefStoryProps {
  isDarkTheme: boolean;
}

export const ChefStory: React.FC<ChefStoryProps> = ({ isDarkTheme }) => {
  const achievements = [
    { year: '2019', title: 'Best Young Chef Europe', org: 'San Pellegrino Awards' },
    { year: '2021', title: 'First Michelin Star', org: 'Michelin Guide France' },
    { year: '2023', title: 'Second Michelin Star', org: 'Michelin Guide World' },
    { year: '2025', title: 'Three Michelin Stars & Innovation Award', org: 'Michelin Guide 2025' },
  ];

  return (
    <section id="chef" className={`relative py-28 px-4 sm:px-6 lg:px-8 transition-colors duration-700 overflow-hidden ${
      isDarkTheme ? 'bg-[#090a0d] text-white' : 'bg-[#faf8f5] text-[#12141d]'
    }`}>
      {/* Background Soft Glow */}
      <div className="absolute top-1/3 left-0 w-96 h-96 rounded-full bg-[#d4af37]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Left Side: Chef Portrait with Ambient Frame */}
        <div className="lg:col-span-5 relative">
          <div className="relative rounded-3xl overflow-hidden border-2 border-[#d4af37]/40 shadow-2xl group">
            <img
              src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=1000&q=80"
              alt="Executive Chef Jean-Luc Vasseur"
              className="w-full h-[520px] object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

            {/* Floating Michelin Badge */}
            <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl glass-panel text-white border border-[#d4af37]/40">
              <div className="flex items-center gap-1.5 text-[#d4af37]">
                <Star className="w-4 h-4 fill-[#d4af37]" />
                <Star className="w-4 h-4 fill-[#d4af37]" />
                <Star className="w-4 h-4 fill-[#d4af37]" />
                <span className="text-xs font-bold uppercase tracking-widest ml-2">3 Michelin Stars</span>
              </div>
              <p className="font-serif text-lg font-bold mt-1">Jean-Luc Vasseur</p>
              <p className="text-[11px] text-slate-300">Executive Chef & Culinary Director</p>
            </div>
          </div>
        </div>

        {/* Right Side: Philosophy & Awards Timeline */}
        <div className="lg:col-span-7 flex flex-col justify-center gap-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 text-[#d4af37] text-xs font-bold uppercase tracking-widest w-fit">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Culinary Vision</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-bold leading-tight">
            "Cooking is not merely nourishment. It is emotion transformed into taste."
          </h2>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Trained under French classical masters in Lyon and Paris, Chef Jean-Luc spent two decades refining his vision: marrying ancient culinary techniques with modern Web3/3D artistry. Every dish served at AURA is designed to stimulate all five human senses in perfect equilibrium.
          </p>

          {/* Animated Signature */}
          <div className="py-2">
            <span className="font-signature text-5xl sm:text-6xl gold-gradient-text block select-none">
              Jean-Luc Vasseur
            </span>
            <span className="text-[10px] uppercase tracking-widest text-[#d4af37] font-semibold block mt-1">
              Hand-signed Culinary Promise
            </span>
          </div>

          {/* Achievements Timeline */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/10">
            {achievements.map((item) => (
              <div
                key={item.year}
                className="p-3.5 rounded-2xl bg-black/40 border border-white/10 flex items-start gap-3"
              >
                <div className="p-2 rounded-xl bg-[#d4af37]/20 text-[#d4af37] shrink-0 font-bold text-xs">
                  {item.year}
                </div>
                <div>
                  <p className="text-xs font-bold text-white">{item.title}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">{item.org}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
