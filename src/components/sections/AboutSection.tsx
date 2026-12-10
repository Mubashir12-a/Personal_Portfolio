import { useState } from 'react';
import { Compass } from 'lucide-react';
import { PORTFOLIO_DATA } from '../../data/portfolio';
import { ParallaxScene } from '../cinema/ParallaxScene';
import { ParallaxLayer } from '../cinema/ParallaxLayer';

export function AboutSection() {
  const [activeFocus, setActiveFocus] = useState<string>('01');

  return (
    <ParallaxScene
      id="about"
      sceneNumber="02"
      chapterTitle="The Origin"
      watermark="ORIGIN"
      altBackground
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Editorial Narrative (Glides at 1x) */}
        <ParallaxLayer offsetY={[24, -20]} className="lg:col-span-7">
          <h2 className="text-3xl sm:text-4xl font-bold theme-text-primary tracking-tight leading-tight">
            {PORTFOLIO_DATA.about.heading}
          </h2>

          <div className="mt-8 pl-5 border-l-2 border-[#4A7C6F] space-y-4 text-sm sm:text-base theme-text-secondary leading-relaxed">
            {PORTFOLIO_DATA.about.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-10 pt-6 border-t border-[var(--border-subtle)] grid grid-cols-3 gap-6">
            <div>
              <p className="text-[11px] font-mono uppercase theme-text-muted">
                Academic Track
              </p>
              <p className="mt-1 text-sm sm:text-base font-semibold theme-text-primary">
                BCA → Honours
              </p>
            </div>
            <div>
              <p className="text-[11px] font-mono uppercase theme-text-muted">
                Core Focus
              </p>
              <p className="mt-1 text-sm sm:text-base font-semibold theme-text-primary">
                MERN &amp; Java
              </p>
            </div>
            <div>
              <p className="text-[11px] font-mono uppercase theme-text-muted">
                Base
              </p>
              <p className="mt-1 text-sm sm:text-base font-semibold theme-text-primary">
                {PORTFOLIO_DATA.profile.locationShort}
              </p>
            </div>
          </div>
        </ParallaxLayer>

        {/* Right Focus Ledger (Glides at faster 1.4x parallax depth) */}
        <ParallaxLayer offsetY={[55, -40]} className="lg:col-span-5">
          <div className="flex items-center justify-between pb-4 border-b border-[var(--border-subtle)]">
            <h3 className="text-sm font-mono uppercase tracking-wider theme-text-primary flex items-center gap-2">
              <Compass className="h-4 w-4 theme-accent-text" />
              Currently Focusing On
            </h3>
            <span className="text-[11px] font-mono theme-espresso-text">
              Active Pillars
            </span>
          </div>

          <div className="divide-y divide-[var(--border-subtle)]">
            {PORTFOLIO_DATA.about.focusAreas.map((area) => {
              const isActive = activeFocus === area.index;
              return (
                <button
                  key={area.index}
                  type="button"
                  onMouseEnter={() => setActiveFocus(area.index)}
                  onClick={() => setActiveFocus(area.index)}
                  className="w-full text-left py-5 px-3 -mx-3 rounded-xl transition-colors cursor-pointer"
                  style={
                    isActive
                      ? { backgroundColor: 'rgba(25, 33, 32, 0.78)' }
                      : undefined
                  }
                >
                  <div className="flex items-start gap-4">
                    <span
                      className="text-xs font-mono mt-0.5 transition-colors"
                      style={{
                        color: isActive
                          ? 'var(--accent-hover)'
                          : 'var(--espresso-light)',
                      }}
                    >
                      {area.index}
                    </span>
                    <div>
                      <h4 className="text-base font-semibold theme-text-primary">
                        {area.title}
                      </h4>
                      <p className="mt-1.5 text-xs sm:text-sm theme-text-secondary leading-relaxed">
                        {area.detail}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </ParallaxLayer>
      </div>
    </ParallaxScene>
  );
}
