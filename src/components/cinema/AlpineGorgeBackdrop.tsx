import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

export function AlpineGorgeBackdrop() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  // Layer 1 & 2: Visible immediately at scroll = 0, gently receding
  const layer1Y = useTransform(
    scrollYProgress,
    [0, 1],
    ['0vh', prefersReducedMotion ? '0vh' : '-6vh']
  );
  const layer2Y = useTransform(
    scrollYProgress,
    [0, 1],
    ['0vh', prefersReducedMotion ? '0vh' : '-14vh']
  );

  // Layer 3: Hidden below viewport initially, rises up as user scrolls
  const layer3Y = useTransform(
    scrollYProgress,
    [0, 0.12, 0.55, 1],
    prefersReducedMotion ? ['0vh', '0vh', '0vh', '0vh'] : ['105vh', '78vh', '10vh', '-16vh']
  );
  const layer3Opacity = useTransform(
    scrollYProgress,
    [0, 0.08, 0.25, 1],
    prefersReducedMotion ? [0.65, 0.65, 0.65, 0.65] : [0, 0.2, 0.65, 0.68]
  );

  // Layer 4: Hidden below viewport initially, rises up last into foreground till end
  const layer4Y = useTransform(
    scrollYProgress,
    [0, 0.28, 0.7, 1],
    prefersReducedMotion ? ['0vh', '0vh', '0vh', '0vh'] : ['110vh', '85vh', '16vh', '-22vh']
  );
  const layer4Opacity = useTransform(
    scrollYProgress,
    [0, 0.24, 0.45, 1],
    prefersReducedMotion ? [0.75, 0.75, 0.75, 0.75] : [0, 0.2, 0.72, 0.78]
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#0F1413]"
    >
      {/* Layer 1 (z-index: 1 — Initially Visible: Misty Overcast Sky) */}
      <motion.div
        style={{ y: layer1Y, zIndex: 1 }}
        className="absolute inset-x-0 top-0 h-[108vh] will-change-transform"
      >
        <img
          src="/gorge/layer-1-sky.jpg"
          alt=""
          className="w-full h-full object-cover object-top opacity-40"
        />
      </motion.div>

      {/* Layer 2 (z-index: 2 — Initially Visible: Distant Himalayan Mountain Peaks) */}
      <motion.div
        style={{ y: layer2Y, zIndex: 2 }}
        className="absolute inset-x-0 top-0 h-[116vh] will-change-transform"
      >
        <img
          src="/gorge/layer-2-mountains.png"
          alt=""
          className="w-full h-full object-cover object-bottom opacity-55"
        />
      </motion.div>

      {/* Layer 3 (z-index: 3 — Rises on Scroll: Mid Gorge Steep Canyon Cliffs) */}
      <motion.div
        style={{ y: layer3Y, opacity: layer3Opacity, zIndex: 3 }}
        className="absolute inset-x-0 top-0 h-[120vh] will-change-transform mix-blend-lighten"
      >
        <img
          src="/gorge/layer-3-cliffs.jpg"
          alt=""
          className="w-full h-full object-cover object-center"
        />
      </motion.div>

      {/* Layer 4 (z-index: 4 — Rises Last on Scroll: Foreground Boulders & Pine Ridge) */}
      <motion.div
        style={{ y: layer4Y, opacity: layer4Opacity, zIndex: 4 }}
        className="absolute inset-x-0 top-0 h-[126vh] will-change-transform"
      >
        <img
          src="/gorge/layer-4-foreground.png"
          alt=""
          className="w-full h-full object-cover object-bottom"
        />
      </motion.div>

      {/* Atmospheric #0F1413 Scrim + Drifting Mist for Crisp Readability */}
      <div
        style={{ zIndex: 5 }}
        className="absolute inset-0 bg-gradient-to-b from-[#0F1413]/70 via-[#0F1413]/60 to-[#0F1413]/90"
      />
      <div
        style={{
          zIndex: 6,
          background:
            'radial-gradient(ellipse 65% 45% at 50% 40%, rgba(237, 241, 240, 0.04) 0%, transparent 72%)',
        }}
        className="animate-mist-slow absolute top-[15%] -left-[10%] w-[120%] h-64 will-change-transform"
      />
    </div>
  );
}
