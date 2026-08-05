import React, { useState } from 'react';
import { Sparkles, ArrowRight, Check } from 'lucide-react';

interface FooterProps {
  isDarkTheme: boolean;
}

export const Footer: React.FC<FooterProps> = ({ isDarkTheme }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => {
      setEmail('');
      setSubscribed(false);
    }, 3000);
  };

  return (
    <footer className={`py-16 px-4 sm:px-6 lg:px-8 border-t transition-colors duration-700 ${
      isDarkTheme
        ? 'bg-[#08090c] border-[#d4af37]/20 text-slate-400'
        : 'bg-[#f5ebd8]/40 border-[#b48c28]/20 text-slate-700'
    }`}>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full border border-[#d4af37] flex items-center justify-center bg-black text-[#d4af37]">
            <span className="font-serif text-xl font-bold">A</span>
          </div>
          <div>
            <span className="font-serif text-xl font-bold uppercase tracking-widest text-white block">
              AURA
            </span>
            <span className="text-[9px] uppercase tracking-widest text-[#d4af37] block">
              Michelin Star Culinary Art
            </span>
          </div>
        </div>

        {/* Newsletter */}
        <form onSubmit={handleSubscribe} className="flex items-center gap-2 w-full max-w-sm">
          <input
            type="email"
            placeholder="Join Secret Tasting Invitations..."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 px-4 py-2.5 rounded-full bg-black/40 border border-white/20 text-xs text-white outline-none focus:border-[#d4af37]"
          />
          <button
            type="submit"
            className="p-2.5 rounded-full bg-[#d4af37] text-black font-bold text-xs hover:scale-105 transition-transform"
          >
            {subscribed ? <Check className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
          </button>
        </form>

        {/* Copyright */}
        <div className="text-xs text-center md:text-right">
          <p>© 2026 AURA Gastronomy Group. All rights reserved.</p>
          <p className="text-[10px] text-[#d4af37] mt-1">Inspired by Apple Design & Michelin Artistry</p>
        </div>
      </div>
    </footer>
  );
};
