import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar as CalendarIcon, Clock, Users, Sparkles, CheckCircle2, Award, Download, MapPin } from 'lucide-react';
import confetti from 'canvas-confetti';
import { ReservationDetails } from '../types';

interface ReservationSectionProps {
  isDarkTheme: boolean;
}

export const ReservationSection: React.FC<ReservationSectionProps> = ({ isDarkTheme }) => {
  const [details, setDetails] = useState<ReservationDetails>({
    date: '2026-08-15',
    time: '19:30',
    guests: 2,
    seatingArea: 'Main Dining Room',
    occasion: 'Anniversary',
    name: 'Alexander Wright',
    email: 'alexander@luxury.com',
    phone: '+1 (555) 234-5678',
    specialRequests: 'Sommelier wine pairing requested.',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const seatingAreas = [
    { name: 'Main Dining Room', seatsLeft: 4, desc: 'Central golden pavilion with ambient lighting' },
    { name: 'Glass VIP Suite', seatsLeft: 1, desc: 'Enclosed wine cellar suite with personal waiter' },
    { name: 'Garden Terrace', seatsLeft: 6, desc: 'Open-air botanical balcony overlooking city skyline' },
    { name: 'Chef\'s Counter', seatsLeft: 2, desc: 'Direct front-row seats facing Chef Jean-Luc\'s kitchen' },
  ];

  const timeSlots = ['18:00', '18:45', '19:30', '20:15', '21:00', '21:45'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);

    // Trigger celebratory confetti burst
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#d4af37', '#fce080', '#ffffff'],
    });
  };

  return (
    <section id="reservation" className={`py-28 px-4 sm:px-6 lg:px-8 transition-colors duration-700 relative ${
      isDarkTheme ? 'bg-[#090a0d] text-white' : 'bg-[#faf8f5] text-[#12141d]'
    }`}>
      {/* Background Ambience Image */}
      <div className="absolute inset-0 pointer-events-none opacity-15 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80"
          alt="Restaurant Ambiance"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 text-[#d4af37] text-xs font-bold uppercase tracking-widest mb-4">
            <CalendarIcon className="w-3.5 h-3.5" />
            <span>VIP Table Booking</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight">
            Reserve Your Culinary Journey
          </h2>
          <p className="font-sans text-xs sm:text-sm text-slate-400 mt-2">
            Instant online reservation with guaranteed priority seating and custom sommelier notes.
          </p>
        </div>

        {/* Glassmorphism Panel Form */}
        <div className={`p-6 sm:p-10 rounded-3xl border shadow-2xl backdrop-blur-xl ${
          isDarkTheme
            ? 'bg-[#12141d]/85 border-[#d4af37]/30 text-white'
            : 'bg-white/90 border-[#b48c28]/30 text-black'
        }`}>
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="flex flex-col gap-8">
              {/* Seating Area Selection */}
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-[#d4af37] block mb-3">
                  1. Choose Dining Atmosphere
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {seatingAreas.map((area) => (
                    <div
                      key={area.name}
                      onClick={() => setDetails({ ...details, seatingArea: area.name as any })}
                      className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                        details.seatingArea === area.name
                          ? 'border-[#d4af37] bg-[#d4af37]/15 shadow-[0_0_15px_rgba(212,175,55,0.2)]'
                          : 'border-white/10 bg-black/30 hover:border-white/30'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-sm">{area.name}</span>
                        <span className="text-[10px] uppercase font-bold text-[#d4af37] px-2 py-0.5 rounded-full bg-[#d4af37]/20">
                          {area.seatsLeft} tables left
                        </span>
                      </div>
                      <p className="text-[11px] opacity-75 mt-1">{area.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Date, Time, Guests */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <label className="text-xs font-bold uppercase tracking-widest text-[#d4af37] block mb-2">
                    Date
                  </label>
                  <input
                    type="date"
                    value={details.date}
                    onChange={(e) => setDetails({ ...details, date: e.target.value })}
                    className="w-full p-3 rounded-xl bg-black/40 border border-white/20 text-xs text-white outline-none focus:border-[#d4af37]"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-widest text-[#d4af37] block mb-2">
                    Time Slot
                  </label>
                  <select
                    value={details.time}
                    onChange={(e) => setDetails({ ...details, time: e.target.value })}
                    className="w-full p-3 rounded-xl bg-black/40 border border-white/20 text-xs text-white outline-none focus:border-[#d4af37]"
                  >
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot} className="bg-[#12141d]">
                        {slot} PM
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-widest text-[#d4af37] block mb-2">
                    Guests
                  </label>
                  <select
                    value={details.guests}
                    onChange={(e) => setDetails({ ...details, guests: parseInt(e.target.value) })}
                    className="w-full p-3 rounded-xl bg-black/40 border border-white/20 text-xs text-white outline-none focus:border-[#d4af37]"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12].map((g) => (
                      <option key={g} value={g} className="bg-[#12141d]">
                        {g} {g === 1 ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Guest Contact Info */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <label className="text-xs font-bold uppercase tracking-widest text-[#d4af37] block mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={details.name}
                    onChange={(e) => setDetails({ ...details, name: e.target.value })}
                    placeholder="John Doe"
                    className="w-full p-3 rounded-xl bg-black/40 border border-white/20 text-xs text-white outline-none focus:border-[#d4af37]"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-widest text-[#d4af37] block mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={details.email}
                    onChange={(e) => setDetails({ ...details, email: e.target.value })}
                    placeholder="john@example.com"
                    className="w-full p-3 rounded-xl bg-black/40 border border-white/20 text-xs text-white outline-none focus:border-[#d4af37]"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-widest text-[#d4af37] block mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    required
                    value={details.phone}
                    onChange={(e) => setDetails({ ...details, phone: e.target.value })}
                    placeholder="+1 (555) 000-0000"
                    className="w-full p-3 rounded-xl bg-black/40 border border-white/20 text-xs text-white outline-none focus:border-[#d4af37]"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-4 rounded-full bg-gradient-to-r from-[#d4af37] via-[#fce080] to-[#b48c28] text-[#0b0c10] font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-xl hover:scale-102 active:scale-98 transition-all"
                data-cursor="CONFIRM"
              >
                <Sparkles className="w-4 h-4" />
                <span>Confirm VIP Table Reservation</span>
              </button>
            </form>
          ) : (
            /* Confirmation Receipt Pass */
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8 flex flex-col items-center gap-6"
            >
              <div className="w-20 h-20 rounded-full bg-[#d4af37]/20 border-2 border-[#d4af37] flex items-center justify-center text-[#d4af37]">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#d4af37]">
                  Reservation Confirmed
                </span>
                <h3 className="font-serif text-3xl font-bold mt-1">We Look Forward to Welcoming You</h3>
                <p className="text-xs text-slate-300 mt-2">
                  A confirmation email & SMS pass has been dispatched to {details.email}.
                </p>
              </div>

              {/* Pass Card */}
              <div className="w-full max-w-md p-6 rounded-2xl bg-black/60 border border-[#d4af37] text-left text-xs space-y-3">
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-slate-400">Guest Name</span>
                  <span className="font-bold text-white">{details.name}</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-slate-400">Atmosphere</span>
                  <span className="font-bold text-[#d4af37]">{details.seatingArea}</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-slate-400">Date & Time</span>
                  <span className="font-bold text-white">{details.date} at {details.time} PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Party Size</span>
                  <span className="font-bold text-white">{details.guests} Guests</span>
                </div>
              </div>

              <button
                onClick={() => setIsSubmitted(false)}
                className="px-6 py-2.5 rounded-full border border-slate-700 text-xs uppercase tracking-wider text-slate-300 hover:text-white"
              >
                Make Another Reservation
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};
