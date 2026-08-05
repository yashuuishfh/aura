import React from 'react';
import { MapPin, Phone, Mail, Clock, Car, ShieldCheck } from 'lucide-react';

interface ContactAndMapProps {
  isDarkTheme: boolean;
}

export const ContactAndMap: React.FC<ContactAndMapProps> = ({ isDarkTheme }) => {
  return (
    <section className={`py-28 px-4 sm:px-6 lg:px-8 transition-colors duration-700 ${
      isDarkTheme ? 'bg-[#0b0c10] text-white' : 'bg-[#faf8f5] text-[#12141d]'
    }`}>
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Contact Info Cards */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#d4af37]">
              Visit Our Sanctuary
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold mt-1">Location & Valet Service</h2>
            <p className="text-xs text-slate-400 mt-2">
              Situated in the heart of the luxury arts district with complimentary private valet parking.
            </p>
          </div>

          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-[#12141d]/80 border border-white/10 flex items-start gap-4">
              <div className="p-3 rounded-xl bg-[#d4af37]/20 text-[#d4af37]">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-sm text-white">AURA Gastronomy</p>
                <p className="text-xs text-slate-400">742 Fifth Avenue, Luxury Arts Quarter, NY 10019</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#12141d]/80 border border-white/10 flex items-start gap-4">
              <div className="p-3 rounded-xl bg-[#d4af37]/20 text-[#d4af37]">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-sm text-white">Operating Hours</p>
                <p className="text-xs text-slate-400">Tue – Sun: 5:00 PM – 12:00 AM (Last seating 10:30 PM)</p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#12141d]/80 border border-white/10 flex items-start gap-4">
              <div className="p-3 rounded-xl bg-[#d4af37]/20 text-[#d4af37]">
                <Car className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-sm text-white">Valet & Dress Code</p>
                <p className="text-xs text-slate-400">Complimentary Tesla/Valet • Elegant Cocktail Attire Required</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stylized Dark Canvas Map */}
        <div className="lg:col-span-7 h-[420px] rounded-3xl overflow-hidden border border-[#d4af37]/30 shadow-2xl relative bg-[#090a0d] flex items-center justify-center">
          {/* Simulated Map Visual Canvas with Pulsing Location Node */}
          <div className="absolute inset-0 bg-[radial-gradient(#1e2230_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />

          {/* Map Grid Lines */}
          <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,100 Q200,150 400,80 T800,200" stroke="#d4af37" strokeWidth="2" fill="none" />
            <path d="M100,0 Q180,300 250,500" stroke="#d4af37" strokeWidth="1.5" fill="none" />
            <path d="M500,0 Q450,200 600,500" stroke="#d4af37" strokeWidth="1.5" fill="none" />
          </svg>

          {/* Central Pulsing Restaurant Location Pin */}
          <div className="relative z-10 flex flex-col items-center">
            <span className="relative flex h-8 w-8 items-center justify-center">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d4af37] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-8 w-8 bg-gradient-to-tr from-[#d4af37] to-[#fce080] shadow-[0_0_25px_#d4af37] items-center justify-center text-black font-bold text-xs">
                A
              </span>
            </span>
            <div className="mt-3 px-4 py-2 rounded-xl bg-black/90 border border-[#d4af37] text-center shadow-2xl">
              <p className="font-serif text-sm font-bold text-white">AURA Culinary Sanctuary</p>
              <p className="text-[10px] text-[#d4af37] uppercase tracking-widest">742 Fifth Avenue, NY</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
