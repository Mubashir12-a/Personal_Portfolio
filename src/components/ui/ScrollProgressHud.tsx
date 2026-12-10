import { motion, useScroll, useSpring } from 'framer-motion';
import { useTheme } from '../../context/theme';

export function ScrollProgressHud() {
  const { theme } = useTheme();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{
        scaleX,
        transformOrigin: '0%',
        background: `linear-gradient(90deg, ${theme.accentHex}, ${theme.espressoLightHex})`,
      }}
      className="fixed top-0 left-0 right-0 z-[80] h-[3px]"
    />
  );
}
