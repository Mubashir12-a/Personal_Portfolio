import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from 'framer-motion';
import { PORTFOLIO_DATA } from '../../data/portfolio';

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('top');
  const [isScrolled, setIsScrolled] = useState(false);

  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 28);
  });

  useEffect(() => {
    const sectionIds = ['top', ...NAV_LINKS.map((l) => l.id)];
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  return (
    <header className="sticky top-4 z-50 px-4 sm:px-6 pointer-events-none">
      <nav
        aria-label="Primary Navigation"
        className={`relative mx-auto overflow-hidden pointer-events-auto transition-all duration-300 ease-out ${
          isScrolled
            ? 'max-w-4xl rounded-2xl border border-[rgba(163,184,178,0.16)] bg-[#192120]/80 backdrop-blur-xl shadow-[0_18px_40px_-14px_rgba(0,0,0,0.75)] px-4 sm:px-5 py-2.5'
            : 'max-w-6xl rounded-2xl border border-transparent bg-transparent px-2 sm:px-4 py-3'
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          {/* Monogram Logo Badge (MA.) with magnetic/rotate hover */}
          <a
            href="#top"
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <motion.span
              whileHover={{ rotate: -6, scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 360, damping: 20 }}
              className="relative h-9 px-2.5 rounded-xl border border-[rgba(163,184,178,0.18)] bg-[#192120]/90 flex items-center justify-center font-display text-sm font-bold tracking-wider text-[#EDF1F0] group-hover:border-[#5E9E8E]/60 transition-colors"
            >
              <span>{PORTFOLIO_DATA.profile.monogram}</span>
              <span
                className="ml-0.5 h-1.5 w-1.5 rounded-full self-end mb-2"
                style={{ backgroundColor: '#9C7A5B' }}
              />
            </motion.span>
            <span className="hidden sm:inline font-display text-sm font-semibold text-[#EDF1F0] tracking-tight group-hover:text-[#5E9E8E] transition-colors">
              {PORTFOLIO_DATA.profile.name}
            </span>
          </a>

          {/* Desktop Links with Magic Pill & Staggered Underline */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`group relative px-3.5 py-1.5 rounded-xl text-xs font-mono tracking-wide transition-colors ${
                    isActive
                      ? 'text-[#EDF1F0]'
                      : 'text-[#98A6A2] hover:text-[#EDF1F0]'
                  }`}
                >
                  {/* Sliding Active Magic Pill */}
                  {isActive && (
                    <motion.span
                      layoutId="nav-magic-pill"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-xl bg-[#4A7C6F]/25 border border-[#5E9E8E]/35 -z-10"
                    >
                      {/* #5E9E8E Bottom Glow Dot */}
                      <span
                        className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 h-1 w-4 rounded-full bg-[#5E9E8E] shadow-[0_0_8px_#5E9E8E]"
                      />
                    </motion.span>
                  )}

                  <span className="relative z-10">{link.label}</span>

                  {/* Hover Underline for Inactive Items */}
                  {!isActive && (
                    <span className="pointer-events-none absolute bottom-1 left-3.5 right-3.5 h-px origin-left scale-x-0 bg-[#5E9E8E]/70 transition-transform duration-300 group-hover:scale-x-100" />
                  )}
                </a>
              );
            })}
          </div>

          {/* Right Location Chip + Animated Hamburger */}
          <div className="flex items-center gap-2.5">
            <span className="hidden lg:inline-flex items-center gap-2 rounded-full border border-[rgba(163,184,178,0.14)] bg-[#131918]/80 px-3 py-1 text-[11px] font-mono text-[#98A6A2]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#9C7A5B]" />
              <span>{PORTFOLIO_DATA.profile.locationShort}</span>
            </span>

            {/* Animated Hamburger-to-X Button */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="md:hidden relative h-9 w-9 rounded-xl border border-[rgba(163,184,178,0.18)] bg-[#192120]/90 flex flex-col items-center justify-center gap-1.5 cursor-pointer"
            >
              <motion.span
                animate={
                  mobileOpen
                    ? { rotate: 45, y: 4 }
                    : { rotate: 0, y: 0 }
                }
                transition={{ duration: 0.22 }}
                className="block h-0.5 w-4 rounded-full bg-[#EDF1F0]"
              />
              <motion.span
                animate={mobileOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                transition={{ duration: 0.16 }}
                className="block h-0.5 w-4 rounded-full bg-[#5E9E8E]"
              />
              <motion.span
                animate={
                  mobileOpen
                    ? { rotate: -45, y: -4 }
                    : { rotate: 0, y: 0 }
                }
                transition={{ duration: 0.22 }}
                className="block h-0.5 w-4 rounded-full bg-[#EDF1F0]"
              />
            </button>
          </div>
        </div>

        {/* Integrated 2px Scroll Progress Bar along bottom edge */}
        <motion.div
          aria-hidden="true"
          style={{
            scaleX: smoothProgress,
            transformOrigin: '0%',
            background: 'linear-gradient(90deg, #4A7C6F, #9C7A5B)',
          }}
          className="absolute bottom-0 left-0 right-0 h-[2px]"
        />
      </nav>

      {/* Staggered Slide-Down Glass Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden mx-auto max-w-4xl mt-2 rounded-2xl border border-[rgba(163,184,178,0.16)] bg-[#192120]/95 backdrop-blur-2xl p-4 pointer-events-auto shadow-2xl"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link, idx) => {
                const isActive = activeSection === link.id;
                return (
                  <motion.a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={() => setMobileOpen(false)}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04 }}
                    className={`px-3.5 py-2.5 rounded-xl text-sm font-mono flex items-center justify-between transition-colors ${
                      isActive
                        ? 'bg-[#4A7C6F]/25 border border-[#5E9E8E]/35 text-[#EDF1F0]'
                        : 'text-[#98A6A2] hover:text-[#EDF1F0]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#5E9E8E]" />
                    )}
                  </motion.a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
