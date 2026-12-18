import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Image as ImageIcon,
  Info,
  Maximize2,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { useTheme } from '../../context/theme';
import { SocialIcon } from '../ui/SocialIcons';
import { TiltCard } from '../ui/TiltCard';
import {
  DynamicIslandModal,
  type DynamicIslandMedia,
} from '../ui/DynamicIslandModal';
import { ParallaxScene } from '../cinema/ParallaxScene';
import { ParallaxLayer } from '../cinema/ParallaxLayer';

const ARCHITECTURE_FLOWS: Record<
  string,
  { layer: string; node: string; detail: string }[]
> = {
  'portfolio-builder': [
    {
      layer: 'Edge Client',
      node: 'React.js on Cloudflare',
      detail: 'Dynamic portfolio editor & public edge-cached delivery',
    },
    {
      layer: 'API & Auth',
      node: 'Node.js + Express on Render',
      detail: 'JWT session tokens, RBAC middleware & Resend OTP onboarding',
    },
    {
      layer: 'Data & Media',
      node: 'MongoDB Atlas + Cloudinary',
      detail: 'Structured user/portfolio schemas & CDN-optimized image pipeline',
    },
  ],
  'mkd-mobility-keeper': [
    {
      layer: 'Frontend UI',
      node: 'React (Vite) + Tailwind CSS',
      detail: 'Multi-vehicle garage dashboard & interactive expense/mileage charts',
    },
    {
      layer: 'BaaS & Security',
      node: 'Supabase Auth + RLS + Node.js',
      detail: 'Per-user isolated vehicle records enforced via Row-Level Security',
    },
    {
      layer: 'Persistence',
      node: 'PostgreSQL + Supabase Storage',
      detail: 'Fuel logs, service history, compliance reminders & document vaults',
    },
  ],
};

interface ProjectsSectionProps {
  onOpenProjectInfo: (projectId: string) => void;
}

export function ProjectsSection({ onOpenProjectInfo }: ProjectsSectionProps) {
  const { theme } = useTheme();
  const [visualMode, setVisualMode] = useState<
    Record<string, 'preview' | 'flow'>
  >({});
  const [activePreview, setActivePreview] = useState<DynamicIslandMedia | null>(
    null
  );

  const getMode = (id: string) => visualMode[id] ?? 'preview';

  return (
    <ParallaxScene
      id="projects"
      sceneNumber="04"
      chapterTitle="Flagship Works"
      watermark="PROJECTS"
      altBackground
    >
      <div className="mb-14">
        <h2 className="text-3xl sm:text-4xl font-bold theme-text-primary tracking-tight">
          Flagship full-stack case studies
        </h2>
      </div>

      <div className="space-y-20">
        {PORTFOLIO_DATA.flagshipProjects.map((project, idx) => {
          const mode = getMode(project.id);
          const flow = ARCHITECTURE_FLOWS[project.id] ?? [];
          const isReversed = idx % 2 === 1;

          const openDynamicPreview = () => {
            setActivePreview({
              badge: 'Project Preview',
              title: project.title,
              subtitle: project.badge,
              imageSrc: project.previewImage,
              imageAlt: `${project.title} preview`,
            });
          };

          return (
            <article
              key={project.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch pt-10 border-t border-[var(--border-subtle)] first:pt-0 first:border-t-0"
            >
              {/* Visual / Architecture Stage with Opposing Parallax */}
              <ParallaxLayer
                offsetY={[48, -38]}
                className={`lg:col-span-5 ${
                  isReversed ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <TiltCard
                  spotlightColor={theme.spotlightRgba}
                  maxTilt={4}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[#192120]/85 backdrop-blur-md p-4 flex flex-col justify-between h-full"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[11px] font-mono theme-text-muted">
                        0{idx + 1} / VISUAL STAGE
                      </span>

                      <div className="inline-flex rounded-lg border border-[var(--border-subtle)] bg-[#0F1413] p-0.5">
                        <button
                          type="button"
                          onClick={() =>
                            setVisualMode((p) => ({
                              ...p,
                              [project.id]: 'preview',
                            }))
                          }
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-mono transition-colors cursor-pointer ${
                            mode === 'preview'
                              ? 'bg-[#192120] theme-text-primary'
                              : 'theme-text-muted hover:theme-text-primary'
                          }`}
                        >
                          <ImageIcon className="h-3 w-3" />
                          Preview
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setVisualMode((p) => ({
                              ...p,
                              [project.id]: 'flow',
                            }))
                          }
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-mono transition-colors cursor-pointer ${
                            mode === 'flow'
                              ? 'bg-[#192120] theme-text-primary'
                              : 'theme-text-muted hover:theme-text-primary'
                          }`}
                        >
                          <Cpu className="h-3 w-3" />
                          System Flow
                        </button>
                      </div>
                    </div>

                    <AnimatePresence mode="wait">
                      {mode === 'preview' ? (
                        <motion.div
                          key="preview"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          <button
                            type="button"
                            onClick={openDynamicPreview}
                            className="w-full group relative overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[#0F1413] cursor-pointer"
                          >
                            <img
                              src={project.previewImage}
                              alt={`${project.title} preview`}
                              className="w-full h-64 sm:h-72 object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                            />
                            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[#0F1413]/85 backdrop-blur-md px-2.5 py-1 text-[11px] font-mono theme-text-primary">
                              <Maximize2 className="h-3 w-3 theme-accent-text" />
                              Expand Preview
                            </span>
                          </button>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="flow"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="space-y-2.5"
                        >
                          {flow.map((step, sIdx) => (
                            <div
                              key={step.layer}
                              className="rounded-xl border border-[var(--border-subtle)] bg-[#131918] p-3"
                            >
                              <div className="flex items-center justify-between">
                                <span className="text-[10px] font-mono uppercase tracking-wider theme-accent-text">
                                  {step.layer}
                                </span>
                                {sIdx < flow.length - 1 && (
                                  <ArrowRight className="h-3 w-3 theme-text-muted rotate-90" />
                                )}
                              </div>
                              <p className="mt-1 text-xs font-semibold theme-text-primary">
                                {step.node}
                              </p>
                              <p className="mt-0.5 text-[11px] theme-text-secondary">
                                {step.detail}
                              </p>
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between text-[11px] font-mono theme-text-muted">
                    <span>{project.badge}</span>
                    <span className="theme-espresso-text">Case 0{idx + 1}</span>
                  </div>
                </TiltCard>
              </ParallaxLayer>

              {/* Editorial Details Column (Glides at 1x) */}
              <ParallaxLayer
                offsetY={[18, -14]}
                className={`lg:col-span-7 flex flex-col justify-between ${
                  isReversed ? 'lg:order-1' : 'lg:order-2'
                }`}
              >
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs font-mono theme-espresso-text">
                      0{idx + 1}
                    </span>
                    <span className="h-px w-8 bg-[var(--border-subtle)]" />
                    <span className="text-xs font-mono uppercase tracking-wider theme-text-muted">
                      {project.badge}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold theme-text-primary tracking-tight">
                    {project.title}
                  </h3>

                  <p className="mt-1.5 text-sm font-medium theme-accent-text">
                    {project.tagline}
                  </p>

                  <p className="mt-4 text-sm sm:text-base theme-text-secondary leading-relaxed">
                    {project.description}
                  </p>

                  <div className="mt-6 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                    {project.highlights.map((item) => (
                      <div
                        key={item.label}
                        className="py-3 flex items-start gap-3"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 theme-accent-text" />
                        <p className="text-xs sm:text-sm theme-text-secondary leading-relaxed">
                          <span className="font-semibold theme-text-primary">
                            {item.label}:{' '}
                          </span>
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[var(--border-subtle)] bg-[#192120] px-2.5 py-1 text-[11px] font-mono theme-text-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noreferrer"
                    title={`Open ${project.title} Live Demo`}
                    className="inline-flex items-center gap-2 rounded-lg theme-btn-primary px-4 py-2.5 text-xs font-semibold transition-colors"
                  >
                    Live Demo
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>

                  <a
                    href={project.sourceCodeUrl}
                    target="_blank"
                    rel="noreferrer"
                    title={`View ${project.title} on GitHub`}
                    className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[#192120] px-4 py-2.5 text-xs font-medium theme-text-primary hover:border-[var(--accent-border)] transition-colors"
                  >
                    <SocialIcon id="github" className="h-3.5 w-3.5" />
                    <span>Source Code (GitHub)</span>
                  </a>

                  <a
                    href={`/projects/${project.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenProjectInfo(project.id);
                    }}
                    className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] px-4 py-2.5 text-xs font-mono theme-text-secondary hover:theme-text-primary hover:border-[var(--accent-border)] transition-colors cursor-pointer"
                  >
                    <Info className="h-3.5 w-3.5 theme-accent-text" />
                    <span>Project Info</span>
                  </a>
                </div>
              </ParallaxLayer>
            </article>
          );
        })}
      </div>

      <DynamicIslandModal
        media={activePreview}
        onClose={() => setActivePreview(null)}
      />
    </ParallaxScene>
  );
}
