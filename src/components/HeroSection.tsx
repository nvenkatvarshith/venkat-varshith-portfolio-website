import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';
import { HeroPolyhedronCanvas } from './HeroPolyhedronCanvas';

export function HeroSection() {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isCoarse || reduced) return;

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const onMove = (e: PointerEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      setParallax({ x: currentX, y: currentY });
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  const scrollToWork = () => {
    const el = document.querySelector('#work');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="top"
      className="relative flex min-h-[92vh] items-center pt-28 pb-20 sm:pt-32 sm:pb-28"
    >
      <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 items-center gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Dominant Typographic Focal Anchor */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7"
        >
          {/* Quiet Unboxed Location & Availability Line */}
          <div className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs tracking-wide text-[#8E94A0]">
            <span className="text-[#F4F4F0]">{PROFILE.location}</span>
            <span aria-hidden="true" className="text-[#E5A93C]">
              •
            </span>
            <span className="text-[#E5A93C]">{PROFILE.availability}</span>
          </div>

          {/* Primary Name Headline */}
          <h1 className="font-display text-[clamp(2.65rem,5.4vw,4.5rem)] font-bold leading-[1.03] tracking-[-0.03em] text-[#F4F4F0]">
            {PROFILE.name}
          </h1>

          {/* Role Title */}
          <p className="mt-5 font-display text-lg font-semibold tracking-tight text-[#D2D6DE] sm:text-xl">
            {PROFILE.title}
          </p>

          {/* Hero Statement */}
          <p className="mt-5 max-w-[54ch] text-base leading-[1.7] text-[#8E94A0] sm:text-[17px]">
            {PROFILE.heroStatement}
          </p>

          {/* Primary CTAs */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <MagneticButton>
              <a
                href={PROFILE.links.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2.5 rounded-xl bg-[#E5A93C] px-6 py-3 text-sm font-semibold text-[#07080A] transition-all duration-150 hover:bg-[#EEB952] whitespace-nowrap"
              >
                <span>View Resume</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </MagneticButton>

            <MagneticButton strength={0.18}>
              <button
                type="button"
                onClick={scrollToWork}
                className="smoked-glass inline-flex min-h-[46px] cursor-pointer items-center gap-2.5 rounded-xl px-6 py-3 text-sm font-medium text-[#F4F4F0] transition-all duration-150 hover:border-[#4CC9F0]/45 hover:text-[#4CC9F0] whitespace-nowrap"
              >
                <span>Explore Work</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </button>
            </MagneticButton>
          </div>

          {/* Quick Social Icon Links */}
          <div className="mt-10 flex items-center gap-3 border-t border-white/[0.07] pt-7">
            <span className="mr-2 font-mono text-xs text-[#8E94A0]">Connect</span>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.02] text-[#8E94A0] transition-all duration-150 hover:border-[#E5A93C]/50 hover:text-[#F4F4F0]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.02] text-[#8E94A0] transition-all duration-150 hover:border-[#4CC9F0]/50 hover:text-[#F4F4F0]"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Send Email"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.02] text-[#8E94A0] transition-all duration-150 hover:border-[#E5A93C]/50 hover:text-[#F4F4F0]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </motion.div>

        {/* Right Column: Interactive 3D Wireframe Polyhedron & Floating Glassmorphic Artifacts */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex min-h-[410px] items-center justify-center sm:min-h-[470px] lg:col-span-5"
        >
          {/* Architectural Frame Crosshairs */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 rounded-3xl border border-white/[0.045]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-3 left-3 h-3.5 w-3.5 border-t border-l border-[#E5A93C]/55"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-3 bottom-3 h-3.5 w-3.5 border-r border-b border-[#4CC9F0]/55"
          />

          {/* Artifact 1: Interactive 3D-Projected Rotating Wireframe Icosahedron */}
          <div
            style={{
              transform: `translate3d(${(parallax.x * -10).toFixed(1)}px, ${(parallax.y * -10).toFixed(1)}px, 0)`,
            }}
            className="relative z-10 flex items-center justify-center transition-transform duration-150 ease-out will-change-transform"
          >
            <HeroPolyhedronCanvas />
          </div>

          {/* Artifact 2: Floating Live Status Indicator ("HYD // IMMEDIATE JOINER") */}
          <div
            style={{
              transform: `translate3d(${(parallax.x * 16).toFixed(1)}px, ${(parallax.y * 14).toFixed(1)}px, 0)`,
            }}
            className="absolute top-2 right-1 z-20 transition-transform duration-150 ease-out will-change-transform sm:top-5 sm:right-2"
          >
            <div className="animate-float-b smoked-glass flex items-center gap-3 rounded-xl px-4 py-2.5">
              <span className="relative flex h-2.5 w-2.5 shrink-0 items-center justify-center">
                <span className="animate-status-pulse absolute inline-flex h-full w-full rounded-full bg-[#E5A93C]" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E5A93C]" />
              </span>
              <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-[#F4F4F0] whitespace-nowrap">
                {PROFILE.statusCode}
              </span>
            </div>
          </div>

          {/* Artifact 3: Floating Abstract Architecture Node Card */}
          <div
            style={{
              transform: `translate3d(${(parallax.x * 22).toFixed(1)}px, ${(parallax.y * 18).toFixed(1)}px, 0)`,
            }}
            className="absolute bottom-1 left-1 z-20 w-[230px] transition-transform duration-150 ease-out will-change-transform sm:bottom-4 sm:left-0 sm:w-[248px]"
          >
            <div className="animate-float-c smoked-glass rounded-xl p-4">
              <div className="mb-3 flex items-center justify-between border-b border-white/[0.07] pb-2">
                <span className="font-mono text-[11px] text-[#8E94A0]">System Topology</span>
                <span className="font-mono text-[11px] text-[#4CC9F0]">Java · AI</span>
              </div>

              <div className="space-y-2.5 font-mono text-xs">
                <div className="flex items-center justify-between text-[#F4F4F0]">
                  <span>Spring &amp; Java 8+</span>
                  <span className="text-[#E5A93C]">Core</span>
                </div>
                <div className="h-px w-full bg-gradient-to-r from-[#E5A93C]/35 via-white/10 to-transparent" />
                <div className="flex items-center justify-between text-[#F4F4F0]">
                  <span>CCv2 &amp; OCC REST</span>
                  <span className="text-[#8E94A0]">Enterprise</span>
                </div>
                <div className="h-px w-full bg-gradient-to-r from-[#4CC9F0]/35 via-white/10 to-transparent" />
                <div className="flex items-center justify-between text-[#F4F4F0]">
                  <span>OpenAI &amp; RAG</span>
                  <span className="text-[#4CC9F0]">Applied AI</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
