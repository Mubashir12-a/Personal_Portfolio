import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { ThemeProvider } from './context/ThemeContext';
import { PORTFOLIO_DATA } from './data/portfolio';
import { AlpineGorgeBackdrop } from './components/cinema/AlpineGorgeBackdrop';
import { AlpineCursorFollower } from './components/ui/AlpineCursorFollower';
import { ClickBurst } from './components/ui/ClickBurst';
import { VelocityMarquee } from './components/ui/VelocityMarquee';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { EducationSection } from './components/sections/EducationSection';
import { ContactSection } from './components/sections/ContactSection';
import { ProjectDetailPage } from './components/pages/ProjectDetailPage';

function getProjectIdFromPath(pathname: string): string | null {
  const match = pathname.match(/^\/projects\/([^/]+)\/?$/);
  return match ? match[1] : null;
}

export function App() {
  const [activeProjectId, setActiveProjectId] = useState<string | null>(() =>
    getProjectIdFromPath(window.location.pathname)
  );

  useEffect(() => {
    const onPopState = () => {
      setActiveProjectId(getProjectIdFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (activeProjectId) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;
      const el = document.querySelector(hash) as HTMLElement | null;
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el, { offset: -72 });
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('click', handleAnchorClick);
      lenis.destroy();
    };
  }, [activeProjectId]);

  const openProjectInfo = (projectId: string) => {
    window.history.pushState({}, '', `/projects/${projectId}`);
    setActiveProjectId(projectId);
    window.scrollTo(0, 0);
  };

  const backToPortfolio = () => {
    window.history.pushState({}, '', '/');
    setActiveProjectId(null);
  };

  const activeProject = activeProjectId
    ? PORTFOLIO_DATA.flagshipProjects.find((p) => p.id === activeProjectId)
    : null;

  if (activeProject) {
    return (
      <ThemeProvider>
        <AlpineCursorFollower />
        <ProjectDetailPage project={activeProject} onBack={backToPortfolio} />
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider>
      <div className="relative min-h-screen bg-[#0F1413] bg-gorge-grid theme-text-primary">
        <AlpineGorgeBackdrop />
        <AlpineCursorFollower />
        <ClickBurst />
        <div className="relative z-10">
          <Navbar />
          <main>
            <HeroSection />
            <VelocityMarquee />
            <AboutSection />
            <div
              aria-hidden="true"
              className="animate-river-shimmer pointer-events-none mx-auto h-px w-3/4 max-w-4xl"
              style={{
                background:
                  'linear-gradient(90deg, transparent, rgba(74, 124, 111, 0.35), transparent)',
              }}
            />
            <SkillsSection />
            <ProjectsSection onOpenProjectInfo={openProjectInfo} />
            <div
              aria-hidden="true"
              className="animate-river-shimmer pointer-events-none mx-auto h-px w-3/4 max-w-4xl"
              style={{
                background:
                  'linear-gradient(90deg, transparent, rgba(74, 124, 111, 0.35), transparent)',
              }}
            />
            <ExperienceSection />
            <EducationSection />
            <ContactSection />
          </main>
          <Footer />
        </div>
      </div>
    </ThemeProvider>
  );
}

export default App;
