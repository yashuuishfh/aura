import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, ShoppingBag, Calendar, Menu, X, Sparkles, Sun, Moon } from 'lucide-react';
import { soundManager } from '../utils/audioSynthesis';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenReservation: () => void;
  isDarkTheme: boolean;
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  onOpenReservation,
  isDarkTheme,
  onToggleTheme,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isAudioActive, setIsAudioActive] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleToggleAudio = () => {
    const active = soundManager.toggle();
    setIsAudioActive(active);
  };

  const navLinks = [
    { name: 'Experience', href: '#hero-section' },
    { name: '3D Ingredients', href: '#ingredients' },
    { name: 'Signature Dishes', href: '#signatures' },
    { name: 'Interactive Menu', href: '#menu' },
    { name: 'Chef Story', href: '#chef' },
    { name: 'Gallery', href: '#gallery' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? isDarkTheme
            ? 'bg-[#0b0c10]/85 backdrop-blur-md border-b border-[#d4af37]/20 py-3 shadow-2xl'
            : 'bg-[#faf8f5]/90 backdrop-blur-md border-b border-[#b48c28]/20 py-3 shadow-md'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#hero-section"
          className="flex items-center gap-3 group cursor-pointer"
          data-cursor="AURA"
        >
          <div className="w-10 h-10 rounded-full border border-[#d4af37] flex items-center justify-center bg-gradient-to-tr from-[#12141d] to-[#1c1f2e] text-[#d4af37] shadow-[0_0_15px_rgba(212,175,55,0.2)] group-hover:scale-105 transition-transform duration-300">
            <span className="font-serif text-xl font-bold tracking-tighter">A</span>
          </div>
          <div>
            <span className={`font-serif text-2xl font-bold tracking-widest uppercase block leading-none ${isDarkTheme ? 'text-white' : 'text-[#1a1c23]'}`}>
              AURA
            </span>
            <span className="text-[9px] font-sans tracking-[0.25em] text-[#d4af37] block uppercase mt-0.5">
              Gastronomy & Art
            </span>
          </div>
        </a>

        {/* Nav Links Desktop */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-xs font-sans font-medium tracking-wider uppercase transition-colors duration-200 hover:text-[#d4af37] ${
                isDarkTheme ? 'text-slate-300' : 'text-slate-700'
              }`}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-3">
          {/* Ambient Sound Button */}
          <button
            onClick={handleToggleAudio}
            className={`p-2.5 rounded-full border transition-all duration-300 flex items-center gap-2 text-xs font-sans ${
              isAudioActive
                ? 'border-[#d4af37] bg-[#d4af37]/20 text-[#fce080] shadow-[0_0_12px_rgba(212,175,55,0.3)]'
                : isDarkTheme
                ? 'border-slate-800 bg-[#12141d]/60 text-slate-400 hover:border-[#d4af37]/50 hover:text-[#d4af37]'
                : 'border-slate-300 bg-white/80 text-slate-600 hover:border-[#d4af37]/50 hover:text-[#b48c28]'
            }`}
            title="Toggle Ambient Restaurant Soundscape"
            data-cursor="AUDIO"
          >
            {isAudioActive ? <Volume2 className="w-4 h-4 animate-pulse" /> : <VolumeX className="w-4 h-4" />}
            <span className="hidden xl:inline text-[11px] font-medium tracking-wider">
              {isAudioActive ? 'Sound On' : 'Ambience'}
            </span>
          </button>

          {/* Theme Switcher */}
          <button
            onClick={onToggleTheme}
            className={`p-2.5 rounded-full border transition-all duration-300 ${
              isDarkTheme
                ? 'border-slate-800 bg-[#12141d]/60 text-slate-300 hover:border-[#d4af37]/50 hover:text-[#d4af37]'
                : 'border-slate-300 bg-white/80 text-slate-700 hover:border-[#d4af37]/50 hover:text-[#b48c28]'
            }`}
            title="Switch Theme Style"
            data-cursor="THEME"
          >
            {isDarkTheme ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4 text-slate-800" />}
          </button>

          {/* Cart Bag */}
          <button
            onClick={onOpenCart}
            className={`relative p-2.5 rounded-full border transition-all duration-300 ${
              isDarkTheme
                ? 'border-slate-800 bg-[#12141d]/60 text-slate-300 hover:border-[#d4af37]/50 hover:text-[#d4af37]'
                : 'border-slate-300 bg-white/80 text-slate-700 hover:border-[#d4af37]/50 hover:text-[#b48c28]'
            }`}
            data-cursor="BAG"
            title="Order Bag"
          >
            <ShoppingBag className="w-4 h-4" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-[#d4af37] text-[#0b0c10] text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-md animate-bounce">
                {cartCount}
              </span>
            )}
          </button>

          {/* Reserve CTA */}
          <button
            onClick={onOpenReservation}
            className="hidden sm:flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#d4af37] via-[#fce080] to-[#b48c28] text-[#0b0c10] font-sans text-xs font-bold tracking-wider uppercase shadow-[0_4px_20px_rgba(212,175,55,0.3)] hover:scale-105 active:scale-95 transition-all duration-300"
            data-cursor="RESERVE"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Reserve Table</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`lg:hidden p-2 rounded-lg border ${
              isDarkTheme ? 'border-slate-800 text-white' : 'border-slate-300 text-slate-800'
            }`}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className={`lg:hidden border-b px-6 py-6 transition-all ${
          isDarkTheme ? 'bg-[#0b0c10] border-slate-800 text-white' : 'bg-[#faf8f5] border-slate-300 text-slate-900'
        }`}>
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-sans uppercase tracking-widest hover:text-[#d4af37]"
              >
                {link.name}
              </a>
            ))}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenReservation();
              }}
              className="mt-2 w-full py-3 rounded-full bg-[#d4af37] text-[#0b0c10] font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              Reserve Table
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
