import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Cloud, Code2, Database, Layers, Server } from 'lucide-react';
import { PORTFOLIO_DATA, type SkillCategory } from '../../data/portfolio';
import { ParallaxScene } from '../cinema/ParallaxScene';
import { ParallaxLayer } from '../cinema/ParallaxLayer';

function CategoryIcon({ id }: { id: SkillCategory['id'] }) {
  const cls = 'h-4 w-4 theme-accent-text';
  switch (id) {
    case 'frontend':
      return <Layers className={cls} />;
    case 'backend':
      return <Server className={cls} />;
    case 'databases':
      return <Database className={cls} />;
    case 'languages':
      return <Code2 className={cls} />;
    case 'cloud':
    default:
      return <Cloud className={cls} />;
  }
}

export function SkillsSection() {
  const [activeCategoryId, setActiveCategoryId] = useState<string>('all');
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);

  const visibleCategories =
    activeCategoryId === 'all'
      ? PORTFOLIO_DATA.skillCategories
      : PORTFOLIO_DATA.skillCategories.filter((c) => c.id === activeCategoryId);

  return (
    <ParallaxScene
      id="skills"
      sceneNumber="03"
      chapterTitle="The Arsenal"
      watermark="ARSENAL"
    >
      {/* Header + Filter Tabs */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div>
          <h2 className="text-3xl sm:text-4xl font-bold theme-text-primary tracking-tight">
            Stack &amp; engineering toolkit
          </h2>
        </div>

        <div className="flex flex-wrap gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[#131918] p-1">
          <button
            type="button"
            onClick={() => setActiveCategoryId('all')}
            className={`relative px-3 py-1.5 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
              activeCategoryId === 'all'
                ? 'theme-text-primary'
                : 'theme-text-secondary hover:text-[#EDF1F0]'
            }`}
          >
            {activeCategoryId === 'all' && (
              <motion.span
                layoutId="skill-tab-pill"
                className="absolute inset-0 rounded-lg border"
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  borderColor: 'var(--accent-border)',
                }}
              />
            )}
            <span className="relative z-10">All</span>
          </button>

          {PORTFOLIO_DATA.skillCategories.map((cat) => {
            const active = activeCategoryId === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategoryId(cat.id)}
                className={`relative px-3 py-1.5 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
                  active
                    ? 'theme-text-primary'
                    : 'theme-text-secondary hover:text-[#EDF1F0]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="skill-tab-pill"
                    className="absolute inset-0 rounded-lg border"
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                      borderColor: 'var(--accent-border)',
                    }}
                  />
                )}
                <span className="relative z-10">{cat.title.split(' ')[0]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Unified Parallax Matrix */}
      <div className="relative rounded-2xl border border-[var(--border-subtle)] bg-[#131918]/90 backdrop-blur-md p-6 sm:p-8 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-6 border-b border-[var(--border-subtle)]">
          <span className="text-xs font-mono theme-text-muted">
            Drag &amp; toss any skill badge — or click to highlight
          </span>
          {selectedSkill && (
            <button
              type="button"
              onClick={() => setSelectedSkill(null)}
              className="rounded-md border px-2.5 py-1 text-xs font-mono cursor-pointer"
              style={{
                backgroundColor: 'var(--accent-soft)',
                borderColor: 'var(--accent-border)',
                color: '#EDF1F0',
              }}
            >
              Selected: {selectedSkill} ×
            </button>
          )}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategoryId}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="divide-y divide-[var(--border-subtle)]"
          >
            {visibleCategories.map((category, idx) => (
              <ParallaxLayer
                key={category.id}
                offsetX={idx % 2 === 0 ? [-16, 10] : [16, -10]}
                offsetY={[16, -12]}
                className="py-5 first:pt-0 last:pb-0 grid grid-cols-1 md:grid-cols-12 gap-4 items-start"
              >
                <div className="md:col-span-4 flex items-start gap-3">
                  <span className="h-8 w-8 rounded-lg border border-[var(--border-subtle)] bg-[#192120] flex items-center justify-center shrink-0 mt-0.5">
                    <CategoryIcon id={category.id} />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold theme-text-primary">
                      {category.title}
                    </h3>
                    <p className="text-xs theme-text-muted mt-0.5">
                      {category.subtitle}
                    </p>
                  </div>
                </div>

                <div className="md:col-span-8 flex flex-wrap gap-2">
                  {category.skills.map((skill) => {
                    const isSelected = selectedSkill === skill;
                    return (
                      <motion.button
                        key={skill}
                        type="button"
                        drag
                        dragSnapToOrigin
                        dragElastic={0.45}
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileDrag={{ scale: 1.12, zIndex: 30, cursor: 'grabbing' }}
                        whileTap={{ scale: 0.96 }}
                        onClick={() =>
                          setSelectedSkill(isSelected ? null : skill)
                        }
                        className="rounded-lg border px-3 py-1.5 text-xs font-mono transition-colors cursor-grab"
                        style={
                          isSelected
                            ? {
                                backgroundColor: 'var(--accent-soft)',
                                borderColor: 'var(--accent-border)',
                                color: '#EDF1F0',
                              }
                            : {
                                backgroundColor: '#192120',
                                borderColor: 'var(--border-subtle)',
                                color: '#98A6A2',
                              }
                        }
                      >
                        {skill}
                      </motion.button>
                    );
                  })}
                </div>
              </ParallaxLayer>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </ParallaxScene>
  );
}
