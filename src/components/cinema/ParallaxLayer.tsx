import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface ParallaxLayerProps {
  children: ReactNode;
  offsetY?: [number, number];
  offsetX?: [number, number];
  className?: string;
}

export function ParallaxLayer({
  children,
  offsetY = [40, -30],
  offsetX = [0, 0],
  className = '',
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], offsetY);
  const x = useTransform(scrollYProgress, [0, 1], offsetX);

  return (
    <motion.div ref={ref} style={{ y, x }} className={className}>
      {children}
    </motion.div>
  );
}
