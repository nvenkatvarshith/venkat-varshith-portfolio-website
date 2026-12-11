import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';
import { MagneticButton } from './MagneticButton';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = PROFILE.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopied(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 2400);
  }, []);

  return (
    <footer id="contact" className="relative scroll-mt-24 pt-16 pb-14 sm:pt-24 sm:pb-16">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <SpotlightCard className="p-8 sm:p-12 lg:p-14">
            <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
              {/* Left Direct Call-To-Action */}
              <div className="lg:col-span-7">
                <p className="font-mono text-xs text-[#E5A93C]">05. Contact</p>
                <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-[#F4F4F0] sm:text-4xl lg:text-[2.6rem]">
                  {PROFILE.contactHeadline}
                </h2>
                <p className="mt-4 font-mono text-xs text-[#8E94A0]">
                  {PROFILE.location} · {PROFILE.availability}
                </p>

                {/* Interactive Email Copy-to-Clipboard Control */}
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <MagneticButton strength={0.16}>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex min-h-[48px] cursor-pointer items-center gap-3 rounded-xl bg-[#F4F4F0] px-5 py-3 text-sm font-semibold text-[#07080A] transition-all duration-150 hover:bg-[#E5A93C]"
                    >
                      <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="font-mono text-xs sm:text-sm">{PROFILE.email}</span>
                      <span className="ml-1 inline-flex items-center gap-1 border-l border-[#07080A]/20 pl-3 font-mono text-xs">
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </span>
                    </button>
                  </MagneticButton>
                </div>
              </div>

              {/* Right Direct Channels */}
              <div className="flex flex-col gap-3 border-t border-white/[0.08] pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                <span className="font-mono text-xs text-[#8E94A0]">Direct Links</span>

                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[48px] items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 text-sm text-[#F4F4F0] transition-all duration-150 hover:border-[#E5A93C]/50 hover:bg-white/[0.04]"
                >
                  <span className="inline-flex items-center gap-3">
                    <Github className="h-4 w-4 text-[#8E94A0] transition-colors group-hover:text-[#E5A93C]" aria-hidden="true" />
                    <span className="font-medium">GitHub</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#8E94A0] transition-colors group-hover:text-[#F4F4F0]">
                    <span>nvenkatvarshith</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </a>

                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[48px] items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 text-sm text-[#F4F4F0] transition-all duration-150 hover:border-[#4CC9F0]/50 hover:bg-white/[0.04]"
                >
                  <span className="inline-flex items-center gap-3">
                    <Linkedin className="h-4 w-4 text-[#8E94A0] transition-colors group-hover:text-[#4CC9F0]" aria-hidden="true" />
                    <span className="font-medium">LinkedIn</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#8E94A0] transition-colors group-hover:text-[#F4F4F0]">
                    <span>venkat-varshith-n</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </a>

                <a
                  href={PROFILE.links.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[48px] items-center justify-between rounded-xl border border-[#E5A93C]/30 bg-[#E5A93C]/[0.07] px-4 py-3 text-sm text-[#F4F4F0] transition-all duration-150 hover:border-[#E5A93C] hover:bg-[#E5A93C]/15"
                >
                  <span className="inline-flex items-center gap-3">
                    <FileText className="h-4 w-4 text-[#E5A93C]" aria-hidden="true" />
                    <span className="font-medium">Resume</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#E5A93C]">
                    <span>Open PDF</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </a>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>

        {/* Quiet Minimal Footer Baseline */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/[0.06] pt-6 font-mono text-xs text-[#8E94A0] sm:flex-row">
          <span>{PROFILE.name}</span>
          <span>{PROFILE.location}</span>
        </div>
      </div>

      {/* Subtle Floating Toast Feedback for Email Copy */}
      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed right-5 bottom-6 z-50 transition-all duration-200 ${
          copied ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
        }`}
      >
        <div className="smoked-glass flex items-center gap-2.5 rounded-xl border border-[#E5A93C]/45 px-4 py-2.5 font-mono text-xs text-[#F4F4F0] shadow-2xl">
          <Check className="h-3.5 w-3.5 text-[#E5A93C]" aria-hidden="true" />
          <span>Copied — {PROFILE.email}</span>
        </div>
      </div>
    </footer>
  );
}
