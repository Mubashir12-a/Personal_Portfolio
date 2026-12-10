import { motion, useScroll, useTransform } from 'framer-motion';
import { useTheme } from '../../context/theme';

export function DepthBackdrop() {
  const { theme } = useTheme();
  const { scrollYProgress } = useScroll();

  const orb1Y = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);
  const orb2Y = useTransform(scrollYProgress, [0, 1], ['0%', '-30%']);
  const ringRotate = useTransform(scrollYProgress, [0, 1], [0, 110]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Atmospheric Pine-Teal Gorge Mist (Top-Left) */}
      <motion.div
        style={{
          y: orb1Y,
          backgroundColor: theme.accentHex,
        }}
        className="absolute -top-32 -left-32 h-[440px] w-[440px] rounded-full opacity-[0.12] blur-[140px]"
      />

      {/* Subtle Warm Espresso Stone Glow (Bottom-Right) */}
      <motion.div
        style={{
          y: orb2Y,
          backgroundColor: theme.espressoHex,
        }}
        className="absolute top-[55%] -right-40 h-[460px] w-[460px] rounded-full opacity-[0.08] blur-[160px]"
      />

      {/* Scroll-Rotating Geometric Ring */}
      <motion.div
        style={{
          rotate: ringRotate,
          borderColor: 'var(--border-subtle)',
        }}
        className="hidden lg:block absolute top-[28%] left-[8%] h-72 w-72 rounded-full border border-dashed opacity-45"
      />
    </div>
  );
}
