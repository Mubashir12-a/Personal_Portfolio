import { GraduationCap } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { ParallaxScene } from '../cinema/ParallaxScene';
import { ParallaxLayer } from '../cinema/ParallaxLayer';

export function EducationSection() {
  return (
    <ParallaxScene
      id="education"
      sceneNumber="06"
      chapterTitle="Academic Arc"
      watermark="EDUCATION"
      altBackground
    >
      <div className="mb-14">
        <h2 className="text-3xl sm:text-4xl font-bold theme-text-primary tracking-tight">
          Academic milestone track
        </h2>
      </div>

      <div className="relative">
        {/* Desktop Connecting Line */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute top-4 left-0 right-0 h-px bg-[var(--border-subtle)]"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PORTFOLIO_DATA.education.map((edu, idx) => {
            const isCurrent = edu.status === 'Current';
            return (
              <ParallaxLayer
                key={edu.id}
                offsetY={[20 + idx * 14, -12 - idx * 8]}
                className="relative pt-0 lg:pt-10"
              >
                <span
                  className="hidden lg:flex absolute top-2 left-0 h-4 w-4 rounded-full border-2 items-center justify-center"
                  style={{
                    backgroundColor: isCurrent
                      ? 'var(--accent-hover)'
                      : '#192120',
                    borderColor: isCurrent
                      ? 'var(--accent-hover)'
                      : 'var(--espresso)',
                  }}
                />

                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono theme-accent-text">
                    <GraduationCap className="h-3.5 w-3.5" />
                    {edu.period}
                  </span>

                  <span
                    className="rounded-full px-2 py-0.5 text-[10px] font-mono border"
                    style={
                      isCurrent
                        ? {
                            backgroundColor: 'var(--accent-soft)',
                            borderColor: 'var(--accent-border)',
                            color: '#EDF1F0',
                          }
                        : {
                            backgroundColor: 'var(--espresso-soft)',
                            borderColor: 'var(--espresso-border)',
                            color: 'var(--espresso-light)',
                          }
                    }
                  >
                    {edu.status}
                  </span>
                </div>

                <h3 className="text-base font-semibold theme-text-primary leading-snug">
                  {edu.degree}
                </h3>

                {edu.institution && (
                  <p className="mt-2 text-xs sm:text-sm theme-text-secondary leading-relaxed">
                    {edu.institution}
                  </p>
                )}

                {edu.affiliation && (
                  <p className="mt-1 text-[11px] font-mono theme-text-muted">
                    {edu.affiliation}
                  </p>
                )}
              </ParallaxLayer>
            );
          })}
        </div>
      </div>
    </ParallaxScene>
  );
}
