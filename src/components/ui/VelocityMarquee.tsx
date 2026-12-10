import { useRef } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';

const ITEMS = [
  'MERN STACK',
  'CORE JAVA',
  'REACT + TYPESCRIPT',
  'POSTGRESQL & SUPABASE',
  'JWT & RBAC',
  'CLOUDFLARE & AWS',
  'THREE.JS INTERACTIVE',
];

export function VelocityMarquee() {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });

  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 4], {
    clamp: false,
  });

  const directionFactor = useRef<number>(1);

  useAnimationFrame((_, delta) => {
    let moveBy = directionFactor.current * -2.2 * (delta / 1000);
    const vf = velocityFactor.get();

    if (vf < 0) {
      directionFactor.current = -1;
    } else if (vf > 0) {
      directionFactor.current = 1;
    }

    moveBy += directionFactor.current * moveBy * Math.abs(vf);

    let next = baseX.get() + moveBy;
    if (next <= -50) next = 0;
    if (next > 0) next = -50;
    baseX.set(next);
  });

  const x = useTransform(baseX, (v) => `${v}%`);

  return (
    <div className="relative overflow-hidden border-y border-[var(--border-subtle)] py-4 select-none">
      <motion.div
        style={{ x }}
        className="flex whitespace-nowrap will-change-transform"
      >
        {[0, 1, 2, 3].map((dup) => (
          <div key={dup} className="flex items-center gap-8 pr-8">
            {ITEMS.map((item) => (
              <span
                key={`${dup}-${item}`}
                className="inline-flex items-center gap-6 text-sm sm:text-base font-display font-bold tracking-widest uppercase theme-text-secondary"
              >
                <span>{item}</span>
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: 'var(--accent)' }}
                />
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
