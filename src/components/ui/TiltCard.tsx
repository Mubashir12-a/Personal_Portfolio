import { type ReactNode, useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
  maxTilt?: number;
  as?: 'div' | 'article' | 'section';
}

export function TiltCard({
  children,
  className = '',
  spotlightColor = 'rgba(74, 124, 111, 0.14)',
  maxTilt = 6,
  as = 'div',
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const opacity = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 220, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 220, damping: 24 });
  const smoothOpacity = useSpring(opacity, { stiffness: 260, damping: 26 });

  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt]);
  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt]);

  const spotlight = useMotionTemplate`radial-gradient(380px circle at ${px}px ${py}px, ${spotlightColor}, transparent 75%)`;

  const updateFromClientPoint = (clientX: number, clientY: number) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = Math.max(0, Math.min(rect.width, clientX - rect.left));
    const y = Math.max(0, Math.min(rect.height, clientY - rect.top));

    px.set(x);
    py.set(y);
    mouseX.set(x / rect.width);
    mouseY.set(y / rect.height);
    opacity.set(1);
  };

  const resetTilt = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
    opacity.set(0);
  };

  const MotionTag =
    as === 'article'
      ? motion.article
      : as === 'section'
        ? motion.section
        : motion.div;

  return (
    <div style={{ perspective: 1100 }} className="h-full">
      <MotionTag
        ref={cardRef}
        onMouseMove={(e) => updateFromClientPoint(e.clientX, e.clientY)}
        onMouseLeave={resetTilt}
        onTouchStart={(e) => {
          const touch = e.touches[0];
          if (touch) updateFromClientPoint(touch.clientX, touch.clientY);
        }}
        onTouchMove={(e) => {
          const touch = e.touches[0];
          if (touch) updateFromClientPoint(touch.clientX, touch.clientY);
        }}
        onTouchEnd={resetTilt}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        whileHover={{ y: -5, scale: 1.008 }}
        whileTap={{ scale: 0.992 }}
        transition={{ type: 'spring', stiffness: 280, damping: 22 }}
        className={`relative h-full overflow-hidden ${className}`}
      >
        {/* Top-edge specular depth rim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px z-20"
          style={{
            background:
              'linear-gradient(90deg, transparent, var(--card-highlight), transparent)',
          }}
        />

        {/* Dynamic Cursor & Touch Spotlight Overlay */}
        <motion.div
          aria-hidden="true"
          style={{
            background: spotlight,
            opacity: smoothOpacity,
          }}
          className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
        />

        {/* Elevated Inner Depth Content */}
        <div
          style={{ transform: 'translateZ(14px)' }}
          className="relative z-10 h-full"
        >
          {children}
        </div>
      </MotionTag>
    </div>
  );
}
