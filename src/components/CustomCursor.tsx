import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

export const CustomCursor: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [cursorText, setCursorText] = useState('');
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });

      const target = e.target as HTMLElement | null;
      if (target) {
        const interactive = target.closest('[data-cursor]');
        if (interactive) {
          const label = interactive.getAttribute('data-cursor') || '';
          setCursorText(label);
          setIsHovered(true);
        } else if (target.closest('button, a, input, select, .cursor-pointer')) {
          setCursorText('');
          setIsHovered(true);
        } else {
          setCursorText('');
          setIsHovered(false);
        }
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] hidden md:block overflow-hidden">
      {/* Outer Glow Ring */}
      <motion.div
        className={`absolute rounded-full border border-[#d4af37]/60 flex items-center justify-center transition-opacity duration-300 ${
          isHovered ? 'bg-[#d4af37]/15 scale-125 border-[#d4af37]' : 'bg-transparent'
        }`}
        animate={{
          x: mousePosition.x - (cursorText ? 36 : 18),
          y: mousePosition.y - (cursorText ? 36 : 18),
          width: cursorText ? 72 : 36,
          height: cursorText ? 72 : 36,
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 28 }}
      >
        {cursorText && (
          <span className="text-[10px] font-bold tracking-widest text-[#fce080] uppercase select-none px-1 text-center leading-tight">
            {cursorText}
          </span>
        )}
      </motion.div>

      {/* Tiny Dot Center */}
      <motion.div
        className="absolute w-2 h-2 bg-[#d4af37] rounded-full shadow-[0_0_10px_#d4af37]"
        animate={{
          x: mousePosition.x - 4,
          y: mousePosition.y - 4,
        }}
        transition={{ type: 'spring', stiffness: 800, damping: 35 }}
      />
    </div>
  );
};
