import { useState } from 'react';
import { Award, Briefcase, Eye } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import {
  DynamicIslandModal,
  type DynamicIslandMedia,
} from '../ui/DynamicIslandModal';
import { ParallaxScene } from '../cinema/ParallaxScene';
import { ParallaxLayer } from '../cinema/ParallaxLayer';

export function ExperienceSection() {
  const [activeCertificate, setActiveCertificate] =
    useState<DynamicIslandMedia | null>(null);

  return (
    <ParallaxScene
      id="experience"
      sceneNumber="05"
      chapterTitle="Field Notes"
      watermark="EXPERIENCE"
    >
      <div className="mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold theme-text-primary tracking-tight">
          Industry exposure &amp; technical training
        </h2>
      </div>

      {/* Dossier Ledger with Parallax Rows */}
      <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
        {PORTFOLIO_DATA.experience.map((item, idx) => {
          const isCert = item.type === 'Certification';
          return (
            <ParallaxLayer
              key={item.id}
              offsetX={idx % 2 === 0 ? [-14, 8] : [14, -8]}
              offsetY={[18, -14]}
              className="py-7 grid grid-cols-1 md:grid-cols-12 gap-5 items-start md:items-center hover:bg-[#131918]/60 px-3 -mx-3 rounded-xl transition-colors"
            >
              <div className="md:col-span-3 flex flex-row md:flex-col items-center md:items-start gap-3 md:gap-2">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-mono border"
                  style={
                    isCert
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
                  {isCert ? (
                    <Award className="h-3 w-3" />
                  ) : (
                    <Briefcase className="h-3 w-3" />
                  )}
                  {item.type}
                </span>
                <span className="text-xs font-mono theme-text-muted">
                  {item.duration}
                </span>
              </div>

              <div className="md:col-span-6">
                <h3 className="text-lg font-semibold theme-text-primary">
                  {item.title}{' '}
                  <span className="theme-text-secondary font-normal">
                    — {item.organization}
                  </span>
                </h3>
                <p className="mt-2 text-sm theme-text-secondary leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="md:col-span-3 flex md:justify-end">
                <button
                  type="button"
                  onClick={() =>
                    setActiveCertificate({
                      badge: `${item.type} Certificate`,
                      title: `${item.title} — ${item.organization}`,
                      subtitle: item.duration,
                      imageSrc: item.certificateImage,
                      imageAlt: `${item.title} certificate from ${item.organization}`,
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[#192120] px-3.5 py-2 text-xs font-mono theme-text-primary hover:border-[var(--accent-border)] transition-colors cursor-pointer"
                >
                  <Eye className="h-3.5 w-3.5 theme-accent-text" />
                  <span>View Certificate</span>
                </button>
              </div>
            </ParallaxLayer>
          );
        })}
      </div>

      <DynamicIslandModal
        media={activeCertificate}
        onClose={() => setActiveCertificate(null)}
      />
    </ParallaxScene>
  );
}
