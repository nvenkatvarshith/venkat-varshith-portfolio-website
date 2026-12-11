import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useSpring } from 'motion/react';
import { EXPERIENCE } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

export function ExperienceSection() {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const [litCount, setLitCount] = useState(1);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 74%', 'end 66%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  useMotionValueEvent(smoothProgress, 'change', (latest) => {
    if (latest >= 0.48) {
      setLitCount(2);
    } else if (latest >= 0.06) {
      setLitCount(1);
    } else {
      setLitCount(1);
    }
  });

  return (
    <section id="experience" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-end"
        >
          <div>
            <p className="font-mono text-xs text-[#E5A93C]">02. Engineering Experience</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F4F4F0] sm:text-4xl">
              Production Backend Track Record
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#8E94A0]">
            Enterprise Java, Spring, and SAP Commerce Cloud engineering across mission-critical production systems.
          </p>
        </motion.div>

        {/* Scroll-Reactive Vertical Timeline (Center Spine on Desktop, Left Spine on Mobile) */}
        <div ref={timelineRef} className="relative py-2">
          {/* Base Unlit Architectural Track */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-[15px] w-px bg-white/[0.08] lg:left-1/2 lg:-translate-x-1/2"
          />

          {/* Scroll-Illuminated Amber-Gold Gradient Beam */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: smoothProgress }}
            className="pointer-events-none absolute top-3 bottom-3 left-[15px] w-[2px] origin-top rounded-full bg-gradient-to-b from-[#E5A93C] via-[#F2C76E] to-[#4CC9F0] shadow-[0_0_16px_rgba(229,169,60,0.65)] will-change-transform lg:left-1/2 lg:-translate-x-1/2"
          />

          <div className="space-y-10 lg:space-y-14">
            {EXPERIENCE.map((item, idx) => {
              const isPrimary = idx === 0;
              const isLeftOnDesktop = idx % 2 === 0;
              const isLit = idx < litCount;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative grid grid-cols-1 items-start pl-10 lg:grid-cols-2 lg:gap-16 lg:pl-0"
                >
                  {/* Pulsing Center Node Ring at Milestone */}
                  <div
                    aria-hidden="true"
                    className="absolute top-7 left-0 z-20 flex h-8 w-8 items-center justify-center lg:left-1/2 lg:-translate-x-1/2"
                  >
                    {/* Animated Outer Ripple Ring */}
                    <span
                      className={`animate-timeline-ripple absolute h-5 w-5 rounded-full border transition-opacity duration-300 ${
                        isLit ? 'opacity-100' : 'opacity-25'
                      } ${
                        isPrimary ? 'border-[#E5A93C]/75' : 'border-[#4CC9F0]/75'
                      }`}
                    />
                    {/* Static Hairline Orbit Ring */}
                    <span
                      className={`absolute h-6 w-6 rounded-full border transition-colors duration-300 ${
                        isLit
                          ? isPrimary
                            ? 'border-[#E5A93C]/45 bg-[#07080A]'
                            : 'border-[#4CC9F0]/45 bg-[#07080A]'
                          : 'border-white/15 bg-[#07080A]'
                      }`}
                    />
                    {/* Core Glowing Node */}
                    <span
                      className={`relative h-2.5 w-2.5 rounded-full transition-all duration-300 ${
                        isPrimary
                          ? isLit
                            ? 'bg-[#E5A93C] shadow-[0_0_16px_rgba(229,169,60,0.95)]'
                            : 'bg-[#E5A93C]/50'
                          : isLit
                            ? 'bg-[#4CC9F0] shadow-[0_0_16px_rgba(76,201,240,0.9)]'
                            : 'bg-[#4CC9F0]/45'
                      }`}
                    />
                  </div>

                  {/* Subtle Horizontal Connector Hairline to Card on Desktop */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-[43px] hidden h-px w-8 lg:block ${
                      isLeftOnDesktop
                        ? 'right-1/2 mr-4 bg-gradient-to-l from-[#E5A93C]/55 to-transparent'
                        : 'left-1/2 ml-4 bg-gradient-to-r from-[#4CC9F0]/55 to-transparent'
                    }`}
                  />

                  {/* Timeline Card Positioned Left or Right on Desktop */}
                  <div
                    className={
                      isLeftOnDesktop
                        ? 'lg:col-start-1 lg:pr-4'
                        : 'lg:col-start-2 lg:pl-4'
                    }
                  >
                    <SpotlightCard
                      className={`p-6 transition-all duration-300 sm:p-8 ${
                        isLit
                          ? isPrimary
                            ? 'border-[#E5A93C]/25'
                            : 'border-[#4CC9F0]/25'
                          : ''
                      }`}
                    >
                      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                        <h3 className="font-display text-xl font-bold text-[#F4F4F0] sm:text-2xl">
                          {item.role}{' '}
                          <span className="font-normal text-[#8E94A0]">—</span>{' '}
                          <span className={isPrimary ? 'text-[#E5A93C]' : 'text-[#4CC9F0]'}>
                            {item.company}
                          </span>
                        </h3>

                        <span className="font-mono text-xs tabular-nums text-[#8E94A0] whitespace-nowrap">
                          {item.duration}
                        </span>
                      </div>

                      <p className="mt-4 text-sm leading-[1.75] text-[#C8CDD6] sm:text-[15px]">
                        {item.focus}
                      </p>

                      {/* Clean Unboxed Focus Areas */}
                      <div className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 border-t border-white/[0.07] pt-4 font-mono text-xs text-[#8E94A0]">
                        {item.domains.map((domain, dIdx) => (
                          <span key={domain} className="inline-flex items-center gap-2.5">
                            <span className="text-[#D2D6DE]">{domain}</span>
                            {dIdx < item.domains.length - 1 && (
                              <span aria-hidden="true" className="text-white/25">
                                ·
                              </span>
                            )}
                          </span>
                        ))}
                      </div>
                    </SpotlightCard>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
