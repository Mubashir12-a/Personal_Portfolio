import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface ParallaxSceneProps {
  id: string;
  sceneNumber?: string;
  chapterTitle?: string;
  watermark: string;
  altBackground?: boolean;
  children: ReactNode;
}

export function ParallaxScene({
  id,
  watermark,
  altBackground = false,
  children,
}: ParallaxSceneProps) {
  const sceneRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sceneRef,
    offset: ['start end', 'end start'],
  });

  // Parallax motion for background watermark & atmospheric glow
  const watermarkX = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const watermarkOpacity = useTransform(
    scrollYProgress,
    [0, 0.25, 0.75, 1],
    [0.02, 0.06, 0.06, 0.02]
  );
  const glowY = useTransform(scrollYProgress, [0, 1], ['-20%', '25%']);
  const contentY = useTransform(scrollYProgress, [0, 0.35, 0.7, 1], [48, 0, 0, -28]);
  const contentOpacity = useTransform(
    scrollYProgress,
    [0, 0.16, 0.85, 1],
    [0.15, 1, 1, 0.35]
  );

  return (
    <section
      ref={sceneRef}
      id={id}
      className={`relative py-28 sm:py-36 px-6 border-t border-[var(--border-subtle)] overflow-hidden ${
        altBackground ? 'theme-section-alt' : ''
      }`}
    >
      {/* Parallax Atmospheric Glow (Zero-cost radial gradient) */}
      <motion.div
        aria-hidden="true"
        style={{
          y: glowY,
          background:
            'radial-gradient(ellipse at center, rgba(74, 124, 111, 0.12) 0%, transparent 70%)',
        }}
        className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 h-[480px] w-[720px] will-change-transform"
      />

      {/* Giant Cinematic Watermark Gliding Horizontally */}
      <motion.div
        aria-hidden="true"
        style={{ x: watermarkX, opacity: watermarkOpacity }}
        className="pointer-events-none select-none absolute top-10 left-0 right-0 text-center font-display font-bold text-[5.5rem] sm:text-[9rem] lg:text-[12rem] tracking-tighter text-[#EDF1F0] whitespace-nowrap leading-none"
      >
        {watermark}
      </motion.div>

      {/* Scene Content with Scroll-Linked Parallax */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto max-w-6xl will-change-transform"
      >
        {children}
      </motion.div>
    </section>
  );
}
