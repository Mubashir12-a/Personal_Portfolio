import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

interface FireflyParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  color: string;
}

export function AlpineCursorFollower() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [enabled] = useState(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.matchMedia('(pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  });
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const angle = useMotionValue(0);

  // Fast core diamond + slower trailing espresso ring
  const coreX = useSpring(rawX, { stiffness: 600, damping: 32 });
  const coreY = useSpring(rawY, { stiffness: 600, damping: 32 });
  const ringX = useSpring(rawX, { stiffness: 170, damping: 22 });
  const ringY = useSpring(rawY, { stiffness: 170, damping: 22 });
  const smoothAngle = useSpring(angle, { stiffness: 260, damping: 24 });

  useEffect(() => {
    if (!enabled) return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const particles: FireflyParticle[] = [];
    let lastX = 0;
    let lastY = 0;
    let rafId = 0;

    const resize = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const spawnFirefly = (x: number, y: number) => {
      if (particles.length > 36) particles.shift();
      const isTeal = Math.random() > 0.35;
      particles.push({
        x: x + (Math.random() - 0.5) * 10,
        y: y + (Math.random() - 0.5) * 10,
        vx: (Math.random() - 0.5) * 0.65,
        vy: -0.35 - Math.random() * 0.65,
        size: 1.4 + Math.random() * 2.1,
        alpha: 0.75,
        decay: 0.018 + Math.random() * 0.015,
        color: isTeal ? '#5E9E8E' : '#B58E6B',
      });
    };

    const onPointerMove = (e: PointerEvent) => {
      setIsVisible(true);
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      const dist = Math.hypot(dx, dy);

      if (dist > 2) {
        const deg = (Math.atan2(dy, dx) * 180) / Math.PI + 45;
        angle.set(deg);
      }

      if (dist > 7) {
        spawnFirefly(e.clientX, e.clientY);
        lastX = e.clientX;
        lastY = e.clientY;
      }

      rawX.set(e.clientX);
      rawY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a, button, input, textarea, [role="button"]')
      );
      setIsHoveringInteractive(interactive);
    };

    const onPointerLeave = () => {
      setIsVisible(false);
    };

    const tick = () => {
      if (ctx && canvas) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;
          p.alpha -= p.decay;

          if (p.alpha <= 0) {
            particles.splice(i, 1);
            continue;
          }

          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 8;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, [angle, enabled, rawX, rawY]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[55] transition-opacity duration-300 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Glacial Firefly Trail Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Outer Trailing Espresso Compass Ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isHoveringInteractive ? 1.55 : 1,
          borderColor: isHoveringInteractive
            ? 'rgba(94, 158, 142, 0.75)'
            : 'rgba(156, 122, 91, 0.5)',
        }}
        transition={{ duration: 0.2 }}
        className="absolute top-0 left-0 h-8 w-8 rounded-full border"
      >
        <span className="absolute -top-0.5 left-1/2 -translate-x-1/2 h-1 w-1 rounded-full bg-[#EDF1F0]" />
      </motion.div>

      {/* Inner Directional Glacial Diamond */}
      <motion.div
        style={{
          x: coreX,
          y: coreY,
          rotate: smoothAngle,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isHoveringInteractive ? 0.75 : 1,
        }}
        className="absolute top-0 left-0 h-2.5 w-2.5 border border-[#5E9E8E] bg-[#4A7C6F]/60 shadow-[0_0_10px_rgba(94,158,142,0.7)]"
      />
    </div>
  );
}
