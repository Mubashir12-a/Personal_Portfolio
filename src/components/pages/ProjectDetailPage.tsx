import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  Cloud,
  Code2,
  Database,
  Layers,
  Maximize2,
  Server,
  Wrench,
} from 'lucide-react';
import type { FlagshipProject } from '../../data/portfolio';
import { PROJECT_DEEP_SPECS } from '../../data/projectDetails';
import { useTheme } from '../../context/theme';
import { AlpineGorgeBackdrop } from '../cinema/AlpineGorgeBackdrop';
import { ClickBurst } from '../ui/ClickBurst';
import { SocialIcon } from '../ui/SocialIcons';
import { TiltCard } from '../ui/TiltCard';
import {
  DynamicIslandModal,
  type DynamicIslandMedia,
} from '../ui/DynamicIslandModal';

interface ProjectDetailPageProps {
  project: FlagshipProject;
  onBack: () => void;
}

type StackTab = 'frontend' | 'backend' | 'languages' | 'cloud';

export function ProjectDetailPage({ project, onBack }: ProjectDetailPageProps) {
  const { theme } = useTheme();
  const spec = PROJECT_DEEP_SPECS[project.id];

  const [stackTab, setStackTab] = useState<StackTab>('frontend');
  const [activeImage, setActiveImage] = useState<DynamicIslandMedia | null>(null);

  if (!spec) {
    return (
      <div className="relative min-h-screen bg-[#0F1413] bg-gorge-grid theme-text-primary">
        <AlpineGorgeBackdrop />
        <ClickBurst />
        <div className="relative z-10 px-6 py-12 mx-auto max-w-5xl w-full">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[#192120]/80 backdrop-blur-xl px-4 py-2 text-xs font-mono theme-text-secondary hover:theme-text-primary hover:border-[var(--accent-border)] transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5 theme-accent-text" />
            <span>Back to Portfolio</span>
          </button>

          <div className="mt-24">
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight theme-text-primary">
              {project.title}
            </h1>
          </div>
        </div>
      </div>
    );
  }

  const stackTabs = [
    { id: 'frontend' as const, label: 'Frontend', icon: Layers },
    ...(spec.backendStack
      ? [{ id: 'backend' as const, label: 'Backend', icon: Server }]
      : []),
    { id: 'languages' as const, label: 'Languages', icon: Code2 },
    { id: 'cloud' as const, label: 'Cloud & Cost', icon: Cloud },
  ];

  const currentTab: StackTab =
    stackTab === 'backend' && !spec.backendStack ? 'frontend' : stackTab;

  return (
    <div className="relative min-h-screen bg-[#0F1413] bg-gorge-grid theme-text-primary">
      <AlpineGorgeBackdrop />
      <ClickBurst />

      <div className="relative z-10">
        {/* Floating Glassmorphic Pill Header */}
        <header className="sticky top-4 z-40 px-4 sm:px-6 pointer-events-none">
          <div className="mx-auto max-w-5xl rounded-2xl border border-[rgba(163,184,178,0.16)] bg-[#192120]/80 backdrop-blur-xl shadow-[0_18px_40px_-14px_rgba(0,0,0,0.75)] px-4 sm:px-5 py-2.5 flex items-center justify-between gap-4 pointer-events-auto">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[#131918]/80 px-3.5 py-2 text-xs font-mono theme-text-secondary hover:theme-text-primary hover:border-[var(--accent-border)] transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5 theme-accent-text" />
              <span>Back to Portfolio</span>
            </button>

            <span className="hidden md:inline text-xs font-mono theme-text-muted truncate">
              {project.title}
            </span>

            <div className="flex items-center gap-2">
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl theme-btn-primary px-3.5 py-2 text-xs font-semibold transition-colors"
              >
                <span>Live Site</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={project.sourceCodeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[#131918]/80 px-3.5 py-2 text-xs font-mono theme-text-primary hover:border-[var(--accent-border)] transition-colors"
              >
                <SocialIcon id="github" className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">GitHub</span>
              </a>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-6xl px-6 py-16 space-y-24">
          {/* Hero Overview */}
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
          >
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--espresso-border)] bg-[var(--espresso-soft)] px-3 py-1 text-[11px] font-mono theme-espresso-text mb-4">
                {project.badge} • {spec.badgeSuffix}
              </span>
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight theme-text-primary leading-tight">
                {project.title}
              </h1>
              <p className="mt-3 text-base sm:text-lg font-display theme-accent-text">
                {spec.subtitle}
              </p>
              <p className="mt-6 pl-5 border-l-2 border-[#4A7C6F] text-sm sm:text-base theme-text-secondary leading-relaxed">
                {spec.overviewParagraph}
              </p>
            </div>

            <div className="lg:col-span-5">
              <TiltCard
                spotlightColor={theme.spotlightRgba}
                maxTilt={4}
                className="rounded-2xl border theme-surface p-6 space-y-4"
              >
                <h2 className="text-xs font-mono uppercase tracking-wider theme-espresso-text">
                  Quick Snapshot
                </h2>
                <div className="divide-y divide-[var(--border-subtle)] text-xs">
                  {spec.snapshot.map((row) => (
                    <div
                      key={row.label}
                      className="py-2.5 flex justify-between gap-4"
                    >
                      <span className="font-mono theme-text-muted shrink-0">
                        {row.label}
                      </span>
                      <span
                        className={`font-mono text-right truncate ${
                          row.highlight
                            ? 'theme-accent-text'
                            : 'theme-text-primary'
                        }`}
                      >
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
              </TiltCard>
            </div>
          </motion.section>

          <div
            aria-hidden="true"
            className="animate-river-shimmer pointer-events-none mx-auto h-px w-3/4 max-w-4xl"
            style={{
              background:
                'linear-gradient(90deg, transparent, rgba(74, 124, 111, 0.35), transparent)',
            }}
          />

          {/* Feature & Screen Gallery */}
          <section>
            <div className="mb-8">
              <p className="text-xs font-mono uppercase tracking-widest theme-accent-text mb-2">
                Visual Showcase
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold theme-text-primary">
                Product screens &amp; user flows
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {spec.gallery.map((item, idx) => (
                <div
                  key={item.src}
                  className={
                    idx === 0 && spec.gallery.length % 3 === 2
                      ? 'md:col-span-2 lg:col-span-2'
                      : ''
                  }
                >
                  <TiltCard
                    spotlightColor={theme.spotlightRgba}
                    maxTilt={3}
                    className="group rounded-2xl border theme-surface overflow-hidden flex flex-col"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setActiveImage({
                          badge: project.title,
                          title: item.title,
                          imageSrc: item.src,
                          imageAlt: item.title,
                        })
                      }
                      className="relative overflow-hidden bg-[#0F1413] w-full cursor-pointer"
                    >
                      <img
                        src={item.src}
                        alt={item.title}
                        className={`w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] ${
                          idx === 0 && spec.gallery.length % 3 === 2
                            ? 'h-64 sm:h-80'
                            : 'h-52 sm:h-56'
                        }`}
                      />
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[#0F1413]/85 px-2.5 py-1 text-[10px] font-mono theme-text-primary">
                        <Maximize2 className="h-3 w-3 theme-accent-text" />
                        Expand
                      </span>
                    </button>
                    <div className="p-4">
                      <h3 className="text-sm font-semibold theme-text-primary">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs theme-text-secondary">
                        {item.caption}
                      </p>
                    </div>
                  </TiltCard>
                </div>
              ))}
            </div>
          </section>

          {/* Architecture & Data Flow */}
          <section>
            <div className="mb-8">
              <p className="text-xs font-mono uppercase tracking-widest theme-accent-text mb-2">
                System Architecture
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold theme-text-primary">
                Architecture &amp; data flow
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {spec.architectureFlow.map((item) => (
                <TiltCard
                  key={item.step}
                  spotlightColor={theme.spotlightRgba}
                  maxTilt={4}
                  className="rounded-2xl border theme-surface p-5"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono theme-espresso-text">
                      {item.step}
                    </span>
                    <span className="text-xs font-mono theme-accent-text">
                      {item.layer}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm theme-text-secondary leading-relaxed">
                    {item.detail}
                  </p>
                </TiltCard>
              ))}
            </div>
          </section>

          {/* Interactive Tech Stack Explorer */}
          <section>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-mono uppercase tracking-widest theme-accent-text mb-2">
                  Engineering Stack
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold theme-text-primary">
                  Tech stack, versions &amp; rationale
                </h2>
              </div>

              <div className="inline-flex flex-wrap gap-1 rounded-xl border border-[var(--border-subtle)] bg-[#131918]/90 backdrop-blur-md p-1">
                {stackTabs.map(({ id, label, icon: Icon }) => {
                  const active = currentTab === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setStackTab(id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#4A7C6F]/25 text-[#EDF1F0] border border-[#5E9E8E]/35'
                          : 'theme-text-secondary hover:theme-text-primary'
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5 theme-accent-text" />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-2xl border theme-surface overflow-hidden">
              {currentTab === 'frontend' && (
                <div className="divide-y divide-[var(--border-subtle)]">
                  {spec.frontendStack.map((row) => (
                    <div
                      key={row.name}
                      className="p-4 sm:px-6 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-baseline"
                    >
                      <div className="md:col-span-3 font-semibold text-sm theme-text-primary">
                        {row.name}
                      </div>
                      <div className="md:col-span-2 text-xs font-mono theme-espresso-text">
                        {row.version}
                      </div>
                      <div className="md:col-span-7 text-xs sm:text-sm theme-text-secondary">
                        {row.why}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {currentTab === 'backend' && spec.backendStack && (
                <div className="divide-y divide-[var(--border-subtle)]">
                  {spec.backendStack.map((row) => (
                    <div
                      key={row.name}
                      className="p-4 sm:px-6 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-baseline"
                    >
                      <div className="md:col-span-3 font-semibold text-sm theme-text-primary">
                        {row.name}
                      </div>
                      <div className="md:col-span-2 text-xs font-mono theme-espresso-text">
                        {row.version}
                      </div>
                      <div className="md:col-span-7 text-xs sm:text-sm theme-text-secondary">
                        {row.why}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {currentTab === 'languages' && (
                <div className="divide-y divide-[var(--border-subtle)]">
                  {spec.coreLanguages.map((lang) => (
                    <div
                      key={lang.name}
                      className="p-4 sm:px-6 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-baseline"
                    >
                      <div className="md:col-span-3 font-semibold text-sm theme-text-primary">
                        {lang.name}
                      </div>
                      <div className="md:col-span-9 text-xs sm:text-sm theme-text-secondary">
                        {lang.note}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {currentTab === 'cloud' && (
                <div className="divide-y divide-[var(--border-subtle)]">
                  {spec.cloudServices.map((svc) => (
                    <div
                      key={svc.service}
                      className="p-4 sm:px-6 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-center"
                    >
                      <div className="md:col-span-3 font-semibold text-sm theme-text-primary">
                        {svc.service}
                      </div>
                      <div className="md:col-span-3 text-xs font-mono theme-text-muted">
                        {svc.role}
                      </div>
                      <div className="md:col-span-1">
                        <span
                          className="rounded px-2 py-0.5 text-[10px] font-mono border"
                          style={
                            svc.cost === 'FREE'
                              ? {
                                  backgroundColor: 'var(--accent-soft)',
                                  borderColor: 'var(--accent-border)',
                                  color: 'var(--accent-hover)',
                                }
                              : {
                                  backgroundColor: 'var(--espresso-soft)',
                                  borderColor: 'var(--espresso-border)',
                                  color: 'var(--espresso-light)',
                                }
                          }
                        >
                          {svc.cost}
                        </span>
                      </div>
                      <div className="md:col-span-5 text-xs sm:text-sm theme-text-secondary">
                        {svc.notes}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* Database Schema & Dev Resources */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-8 items-start">
            <div className="lg:col-span-7">
              <TiltCard
                spotlightColor={theme.spotlightRgba}
                maxTilt={3}
                className="rounded-2xl border theme-surface p-6 space-y-4"
              >
                <div>
                  <h2 className="text-sm font-mono uppercase tracking-wider theme-accent-text flex items-center gap-2">
                    <Database className="h-4 w-4" />
                    {spec.schemaTitle}
                  </h2>
                  {spec.schemaSubtitle && (
                    <p className="mt-1 text-xs font-mono theme-text-muted">
                      {spec.schemaSubtitle}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {spec.schemaItems.map((tbl) => (
                    <div
                      key={tbl.name}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[#0F1413]/75 p-3.5"
                    >
                      <p className="text-xs font-semibold font-mono theme-text-primary">
                        {tbl.name}
                      </p>
                      <p className="mt-1 text-[11px] theme-text-secondary leading-relaxed">
                        {tbl.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </TiltCard>
            </div>

            <div className="lg:col-span-5">
              <TiltCard
                spotlightColor={theme.spotlightRgba}
                maxTilt={3}
                className="rounded-2xl border theme-surface p-6 space-y-4"
              >
                <h2 className="text-sm font-mono uppercase tracking-wider theme-espresso-text flex items-center gap-2">
                  <Wrench className="h-4 w-4" />
                  Dev Tools &amp; Design Resources
                </h2>

                <div className="grid grid-cols-1 gap-3">
                  {spec.devResources.map((res) => (
                    <div
                      key={res.name}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[#0F1413]/75 p-3.5"
                    >
                      <p className="text-xs font-semibold font-mono theme-text-primary">
                        {res.name}
                      </p>
                      <p className="mt-1 text-[11px] theme-text-secondary leading-relaxed">
                        {res.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </TiltCard>
            </div>
          </section>
        </main>
      </div>

      <DynamicIslandModal
        media={activeImage}
        onClose={() => setActiveImage(null)}
      />
    </div>
  );
}
