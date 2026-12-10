import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useTheme } from '../../context/theme';

interface Burst {
  id: number;
  x: number;
  y: number;
}

export function ClickBurst() {
  const { theme } = useTheme();
  const [bursts, setBursts] = useState<Burst[]>([]);

  useEffect(() => {
    let counter = 0;
    const onPointerDown = (e: PointerEvent) => {
      const id = ++counter;
      setBursts((prev) => [...prev.slice(-4), { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.id !== id));
      }, 650);
    };

    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    return () => window.removeEventListener('pointerdown', onPointerDown);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      <AnimatePresence>
        {bursts.map((burst) => (
          <motion.div
            key={burst.id}
            initial={{
              x: burst.x - 24,
              y: burst.y - 24,
              scale: 0.2,
              opacity: 0.9,
            }}
            animate={{
              scale: 2.2,
              opacity: 0,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            style={{
              borderColor: theme.accentHex,
              boxShadow: `0 0 18px ${theme.accentHex}`,
            }}
            className="absolute h-12 w-12 rounded-full border-2"
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
