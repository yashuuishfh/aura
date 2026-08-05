import React, { useEffect, useRef, useState } from 'react';
import { Sparkles, Wind, Flame, Eye } from 'lucide-react';

export type DustType = 'all' | 'gold' | 'flour' | 'herb';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  maxSize: number;
  color: string;
  type: 'gold' | 'flour' | 'herb';
  alpha: number;
  maxAlpha: number;
  life: number;
  maxLife: number;
  decay: number;
  rotation: number;
  vRot: number;
  sparkleSpeed?: number;
}

interface CulinaryParticleCanvasProps {
  isDarkTheme: boolean;
  activeDustType?: DustType;
  onDustTypeChange?: (type: DustType) => void;
  triggerBurstTrigger?: number; // Increment to trigger a burst at center or cursor
}

export const CulinaryParticleCanvas: React.FC<CulinaryParticleCanvasProps> = ({
  isDarkTheme,
  activeDustType = 'all',
  onDustTypeChange,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  
  const [selectedDust, setSelectedDust] = useState<DustType>(activeDustType);
  const [isHovered, setIsHovered] = useState(false);
  const [particleCountDisplay, setParticleCountDisplay] = useState(0);

  const mouseRef = useRef({
    x: -1000,
    y: -1000,
    prevX: -1000,
    prevY: -1000,
    vx: 0,
    vy: 0,
    isInside: false,
  });

  const particlesRef = useRef<Particle[]>([]);
  const animFrameIdRef = useRef<number | null>(null);
  const isVisibleRef = useRef(false);

  const colors = {
    gold: ['#d4af37', '#fce080', '#e5c158', '#ffffff', '#b48c28'],
    flour: isDarkTheme
      ? ['rgba(255, 255, 255, 0.85)', 'rgba(245, 242, 235, 0.75)', 'rgba(225, 220, 210, 0.6)']
      : ['rgba(120, 110, 95, 0.65)', 'rgba(160, 150, 135, 0.55)', 'rgba(200, 190, 175, 0.45)'],
    herb: ['#8ba870', '#5b8344', '#a3c488', '#3d5c29', '#d1e6bc'],
  };

  const currentDustTypeRef = useRef<DustType>(selectedDust);
  currentDustTypeRef.current = selectedDust;

  const createParticle = (
    x: number,
    y: number,
    forcedType?: 'gold' | 'flour' | 'herb',
    isBurst = false
  ): Particle => {
    let type: 'gold' | 'flour' | 'herb' = forcedType || 'gold';
    if (!forcedType) {
      if (currentDustTypeRef.current === 'all') {
        const rand = Math.random();
        type = rand < 0.45 ? 'gold' : rand < 0.8 ? 'flour' : 'herb';
      } else {
        type = currentDustTypeRef.current as 'gold' | 'flour' | 'herb';
      }
    }

    const typeColors = colors[type];
    const color = typeColors[Math.floor(Math.random() * typeColors.length)];

    let size = Math.random() * 2.5 + 1;
    if (type === 'flour') size = Math.random() * 3.5 + 1.2;
    if (type === 'herb') size = Math.random() * 2 + 0.8;

    const angle = Math.random() * Math.PI * 2;
    const speed = isBurst ? Math.random() * 4 + 1.5 : Math.random() * 0.8 + 0.2;

    const vx = Math.cos(angle) * speed + (Math.random() - 0.5) * 0.4;
    const vy = Math.sin(angle) * speed - (type === 'gold' ? Math.random() * 0.5 : 0.1); // Gold floats slightly upward

    const maxAlpha = Math.random() * 0.6 + 0.3;

    return {
      x,
      y,
      vx,
      vy,
      size,
      maxSize: size * (Math.random() * 0.5 + 1),
      color,
      type,
      alpha: isBurst ? maxAlpha : 0,
      maxAlpha,
      life: 0,
      maxLife: Math.random() * 180 + 100,
      decay: Math.random() * 0.005 + 0.002,
      rotation: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.05,
      sparkleSpeed: type === 'gold' ? Math.random() * 0.08 + 0.02 : 0,
    };
  };

  // Handle Resize and Canvas setup
  useEffect(() => {
    const handleResize = () => {
      if (!canvasRef.current || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;

      canvasRef.current.width = rect.width * dpr;
      canvasRef.current.height = rect.height * dpr;
      canvasRef.current.style.width = `${rect.width}px`;
      canvasRef.current.style.height = `${rect.height}px`;

      const ctx = canvasRef.current.getContext('2d');
      if (ctx) {
        ctx.scale(dpr, dpr);
      }

      // Populate ambient background particles
      if (particlesRef.current.length === 0) {
        const initialCount = Math.floor((rect.width * rect.height) / 12000);
        for (let i = 0; i < initialCount; i++) {
          particlesRef.current.push(
            createParticle(
              Math.random() * rect.width,
              Math.random() * rect.height,
              undefined,
              false
            )
          );
        }
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isDarkTheme]);

  // Intersection Observer to run loop ONLY when near viewport
  useEffect(() => {
    if (!containerRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisibleRef.current = entry.isIntersecting;
          if (entry.isIntersecting) {
            startLoop();
          } else {
            stopLoop();
          }
        });
      },
      { rootMargin: '200px 0px 200px 0px', threshold: 0.01 }
    );

    observer.observe(containerRef.current);

    return () => {
      observer.disconnect();
      stopLoop();
    };
  }, []);

  const stopLoop = () => {
    if (animFrameIdRef.current !== null) {
      cancelAnimationFrame(animFrameIdRef.current);
      animFrameIdRef.current = null;
    }
  };

  const startLoop = () => {
    if (animFrameIdRef.current !== null) return;

    const render = () => {
      if (!isVisibleRef.current) {
        stopLoop();
        return;
      }

      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (!canvas || !container) return;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const rect = container.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;

      ctx.clearRect(0, 0, width, height);

      const mouse = mouseRef.current;
      const particles = particlesRef.current;

      // Mouse speed calculation
      mouse.vx = mouse.x - mouse.prevX;
      mouse.vy = mouse.y - mouse.prevY;
      mouse.prevX = mouse.x;
      mouse.prevY = mouse.y;

      const mouseSpeed = Math.hypot(mouse.vx, mouse.vy);

      // Spawn new particles along mouse path if moving
      if (mouse.isInside && mouseSpeed > 1) {
        const spawnCount = Math.min(Math.floor(mouseSpeed / 3) + 1, 6);
        for (let i = 0; i < spawnCount; i++) {
          const offsetX = (Math.random() - 0.5) * 20;
          const offsetY = (Math.random() - 0.5) * 20;
          particles.push(
            createParticle(mouse.x + offsetX, mouse.y + offsetY, undefined, true)
          );
        }
      }

      // Maintain baseline ambient density
      const targetAmbient = Math.floor((width * height) / 14000);
      if (particles.length < targetAmbient) {
        particles.push(
          createParticle(Math.random() * width, Math.random() * height, undefined, false)
        );
      }

      // Cap maximum active particles for high FPS guarantee
      if (particles.length > 220) {
        particles.splice(0, particles.length - 220);
      }

      // Update and Draw Particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];

        p.life += 1;
        p.rotation += p.vRot;

        // Fade in/out lifecycle
        if (p.life < 30) {
          p.alpha = Math.min(p.maxAlpha, (p.life / 30) * p.maxAlpha);
        } else {
          p.alpha -= p.decay;
        }

        // Particle dynamics & Air Resistance
        p.vx *= 0.98;
        p.vy *= 0.98;

        // Custom buoyancy based on particle type
        if (p.type === 'gold') {
          p.vy -= 0.03; // Gold floats upward gently
          if (p.sparkleSpeed) {
            p.alpha = Math.abs(Math.sin(p.life * p.sparkleSpeed)) * p.maxAlpha;
          }
        } else if (p.type === 'flour') {
          p.vy += 0.01; // Flour drifts down like powder
          p.vx += Math.sin(p.life * 0.03) * 0.15; // Flour swirly drift
        } else if (p.type === 'herb') {
          p.vx += Math.cos(p.life * 0.04) * 0.1;
          p.vy += Math.sin(p.life * 0.02) * 0.05;
        }

        // Mouse force repulsion / swirl
        if (mouse.isInside) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          const maxDist = 130;

          if (dist < maxDist && dist > 0) {
            const force = (1 - dist / maxDist) * 1.8;
            const angle = Math.atan2(dy, dx);

            // Combination of repulsion and swirl
            p.vx += Math.cos(angle) * force * 0.8 + (mouse.vx * 0.08);
            p.vy += Math.sin(angle) * force * 0.8 + (mouse.vy * 0.08);
          }
        }

        p.x += p.vx;
        p.y += p.vy;

        // Render Particle
        if (p.alpha > 0.01 && p.x > -20 && p.x < width + 20 && p.y > -20 && p.y < height + 20) {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.globalAlpha = Math.max(0, Math.min(1, p.alpha));

          if (p.type === 'gold') {
            // Gold Sparkle / Star shape
            ctx.fillStyle = p.color;
            ctx.shadowColor = '#d4af37';
            ctx.shadowBlur = 8;

            ctx.beginPath();
            ctx.arc(0, 0, p.size, 0, Math.PI * 2);
            ctx.fill();
          } else if (p.type === 'flour') {
            // Soft flour powder puff (radial gradient)
            const radGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size * 1.5);
            radGrad.addColorStop(0, p.color);
            radGrad.addColorStop(1, 'rgba(255,255,255,0)');

            ctx.fillStyle = radGrad;
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 1.5, 0, Math.PI * 2);
            ctx.fill();
          } else if (p.type === 'herb') {
            // Herb fleck shape
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.ellipse(0, 0, p.size * 1.2, p.size * 0.6, 0, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.restore();
        } else if (p.alpha <= 0 || p.life > p.maxLife) {
          // Remove dead particles
          particles.splice(i, 1);
        }
      }

      setParticleCountDisplay(particles.length);

      animFrameIdRef.current = requestAnimationFrame(render);
    };

    animFrameIdRef.current = requestAnimationFrame(render);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    mouseRef.current.x = e.clientX - rect.left;
    mouseRef.current.y = e.clientY - rect.top;
    mouseRef.current.isInside = true;
    if (!isHovered) setIsHovered(true);
  };

  const handleMouseLeave = () => {
    mouseRef.current.isInside = false;
    mouseRef.current.x = -1000;
    mouseRef.current.y = -1000;
    setIsHovered(false);
  };

  const handleDustSelect = (type: DustType) => {
    setSelectedDust(type);
    if (onDustTypeChange) onDustTypeChange(type);

    // Trigger burst when type changes
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      for (let i = 0; i < 40; i++) {
        particlesRef.current.push(
          createParticle(centerX, centerY, type === 'all' ? undefined : (type as any), true)
        );
      }
    }
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="absolute inset-0 z-0 overflow-hidden pointer-events-auto"
    >
      {/* Interactive Canvas */}
      <canvas
        ref={canvasRef}
        className="block w-full h-full pointer-events-none"
      />

      {/* Floating Dust Filter Bar */}
      <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5 p-1 rounded-full bg-black/60 backdrop-blur-md border border-[#d4af37]/30 shadow-lg text-[11px]">
        <div className="hidden sm:flex items-center gap-1 px-2 text-[#d4af37] font-semibold">
          <Wind className="w-3.5 h-3.5 animate-pulse" />
          <span className="uppercase text-[9px] tracking-wider">Culinary Emitter:</span>
        </div>

        {(['all', 'gold', 'flour', 'herb'] as DustType[]).map((type) => {
          const isActive = selectedDust === type;
          const labels: Record<DustType, string> = {
            all: '✨ All Dusts',
            gold: '⚜️ Saffron Gold',
            flour: '🌾 Artisanal Flour',
            herb: '🌿 Herb Dust',
          };

          return (
            <button
              key={type}
              onClick={() => handleDustSelect(type)}
              className={`px-3 py-1 rounded-full font-bold transition-all duration-300 ${
                isActive
                  ? 'bg-gradient-to-r from-[#d4af37] to-[#fce080] text-black shadow-md scale-105'
                  : 'text-slate-300 hover:text-white hover:bg-white/10'
              }`}
            >
              {labels[type]}
            </button>
          );
        })}
      </div>

      {/* Micro Status Hint */}
      {isHovered && (
        <div className="absolute bottom-4 left-6 z-20 pointer-events-none flex items-center gap-2 text-[10px] text-[#d4af37] bg-black/70 px-3 py-1 rounded-full border border-[#d4af37]/20 backdrop-blur-sm animate-fade-in">
          <Sparkles className="w-3 h-3 animate-spin" />
          <span>Interactive particles: {particleCountDisplay} active • Move cursor to sift particles</span>
        </div>
      )}
    </div>
  );
};
