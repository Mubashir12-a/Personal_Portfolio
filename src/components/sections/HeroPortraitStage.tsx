import { Suspense, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { RotateCw } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { useTheme } from '../../context/theme';

export function HeroPortraitStage() {
  const { theme } = useTheme();
  const stageRef = useRef<HTMLDivElement>(null);

  const [isFlipped, setIsFlipped] = useState(false);

  // 3D tilt & parallax motion values
  const normX = useMotionValue(0.5);
  const normY = useMotionValue(0.5);

  const smoothX = useSpring(normX, { stiffness: 220, damping: 24 });
  const smoothY = useSpring(normY, { stiffness: 220, damping: 24 });

  const rotateX = useTransform(smoothY, [0, 1], [11, -11]);
  const rotateY = useTransform(smoothX, [0, 1], [-11, 11]);
  const badgeShiftX = useTransform(smoothX, [0, 1], [-18, 18]);
  const badgeShiftY = useTransform(smoothY, [0, 1], [-14, 14]);
  const backRingShiftX = useTransform(smoothX, [0, 1], [14, -14]);
  const backRingShiftY = useTransform(smoothY, [0, 1], [10, -10]);

  const updateFromClientPoint = (clientX: number, clientY: number) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const xPct = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const yPct = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));

    normX.set(xPct);
    normY.set(yPct);
  };

  const resetStageTilt = () => {
    normX.set(0.5);
    normY.set(0.5);
  };

  return (
    <div
      ref={stageRef}
      onMouseMove={(e) => updateFromClientPoint(e.clientX, e.clientY)}
      onMouseLeave={resetStageTilt}
      onTouchStart={(e) => {
        const touch = e.touches[0];
        if (touch) updateFromClientPoint(touch.clientX, touch.clientY);
      }}
      onTouchMove={(e) => {
        const touch = e.touches[0];
        if (touch) updateFromClientPoint(touch.clientX, touch.clientY);
      }}
      onTouchEnd={resetStageTilt}
      className="relative h-[400px] sm:h-[460px] lg:h-[510px] rounded-3xl border theme-surface overflow-hidden flex items-center justify-center p-5 sm:p-7"
    >
      {/* Ambient 3D WebGL Sparkles Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 opacity-80">
        <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 5], fov: 45 }} gl={{ alpha: true }}>
          <Suspense fallback={null}>
            <Sparkles
              count={55}
              scale={6.5}
              size={1.8}
              speed={0.35}
              opacity={0.55}
              color={theme.accentHoverHex}
            />
          </Suspense>
        </Canvas>
      </div>

      {/* Top-Right Flip Button */}
      <div className="absolute top-4 right-4 z-20">
        <button
          type="button"
          onClick={() => setIsFlipped((prev) => !prev)}
          title="Flip card for Developer Specs"
          aria-label="Flip portrait card"
          className="p-2 rounded-xl border border-[rgba(163,184,178,0.18)] bg-[#0F1413]/70 backdrop-blur-md text-[#EDF1F0] hover:border-[#5E9E8E]/60 transition-colors cursor-pointer"
        >
          <RotateCw className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* 3D Interactive Portrait Card */}
      <div
        style={{ perspective: 1100 }}
        className="relative z-10 w-full max-w-[300px] sm:max-w-[320px] h-[320px] sm:h-[370px]"
      >
        {/* Recessed Back Depth Halo */}
        <motion.div
          aria-hidden="true"
          style={{
            x: backRingShiftX,
            y: backRingShiftY,
            borderColor: 'var(--accent-border)',
          }}
          className="pointer-events-none absolute -inset-3 rounded-[30px] border border-dashed opacity-55"
        />

        {/* Outer tilt wrapper (cursor/touch 3D tilt) */}
        <motion.div
          style={{
            rotateX,
            rotateY,
            transformStyle: 'preserve-3d',
          }}
          className="relative w-full h-full"
        >
          {/* Inner flip wrapper (click-only 180deg flip) */}
          <motion.div
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ type: 'spring', stiffness: 220, damping: 24 }}
            style={{ transformStyle: 'preserve-3d' }}
            onClick={() => setIsFlipped((prev) => !prev)}
            className="relative w-full h-full cursor-pointer"
          >
            {/* FRONT: Clean Portrait Image */}
            <div
              style={{ backfaceVisibility: 'hidden' }}
              className="absolute inset-0 rounded-3xl border border-[var(--border-strong)] bg-[#0F1413] overflow-hidden shadow-2xl"
            >
              <img
                src={PORTFOLIO_DATA.profile.avatarImage}
                alt={PORTFOLIO_DATA.profile.name}
                className="w-full h-full object-cover object-[50%_72%]"
              />
            </div>

            {/* BACK: Interactive Developer Spec Card */}
            <div
              style={{
                backfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
              }}
              className="absolute inset-0 rounded-3xl border border-[var(--border-strong)] theme-surface-strong backdrop-blur-xl p-6 flex flex-col justify-between shadow-2xl"
            >
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest theme-accent-text">
                  Developer Spec
                </span>
                <h3 className="mt-1 text-xl font-bold theme-text-primary">
                  {PORTFOLIO_DATA.profile.name}
                </h3>
                <p className="mt-1 text-xs theme-text-secondary">
                  BCA Honours Scholar • MERN &amp; Core Java
                </p>

                <div className="mt-5 space-y-2.5 border-t border-[var(--border-subtle)] pt-4 text-xs">
                  <div className="flex justify-between">
                    <span className="font-mono theme-text-muted">Stack</span>
                    <span className="font-medium theme-text-primary">MERN + PostgreSQL</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-mono theme-text-muted">Core Lang</span>
                    <span className="font-medium theme-text-primary">Java &amp; TypeScript</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-mono theme-text-muted">Cloud</span>
                    <span className="font-medium theme-text-primary">AWS • Cloudflare • Vercel</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-mono theme-text-muted">Base</span>
                    <span className="font-medium theme-accent-text">Srinagar, J&amp;K</span>
                  </div>
                </div>
              </div>

              <p className="text-[11px] font-mono theme-text-muted text-center">
                Click card to flip back ↺
              </p>
            </div>
          </motion.div>
        </motion.div>

        {/* Floating 3D Depth Parallax Badges */}
        {!isFlipped && (
          <>
            <motion.div
              style={{ x: badgeShiftX, y: badgeShiftY }}
              className="pointer-events-none absolute -left-5 top-10 rounded-xl border border-[var(--border-strong)] theme-surface-strong backdrop-blur-md px-3 py-1.5 text-[11px] font-mono theme-text-primary shadow-xl"
            >
              MERN Stack
            </motion.div>
            <motion.div
              style={{ x: badgeShiftX, y: badgeShiftY }}
              className="pointer-events-none absolute -right-5 top-24 rounded-xl border border-[var(--border-strong)] theme-surface-strong backdrop-blur-md px-3 py-1.5 text-[11px] font-mono theme-accent-text shadow-xl"
            >
              Core Java
            </motion.div>
            <motion.div
              style={{ x: badgeShiftX, y: badgeShiftY }}
              className="pointer-events-none absolute -left-3 bottom-12 rounded-xl border border-[var(--border-strong)] theme-surface-strong backdrop-blur-md px-3 py-1.5 text-[11px] font-mono theme-text-secondary shadow-xl"
            >
              BCA Honours
            </motion.div>
          </>
        )}
      </div>
    </div>
  );
}
