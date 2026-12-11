import { motion } from 'motion/react';
import { CERTIFICATION, EDUCATION } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

export function EducationSection() {
  return (
    <section aria-labelledby="education-heading" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 border-b border-white/[0.08] pb-6"
        >
          <p className="font-mono text-xs text-[#E5A93C]">04. Education &amp; Credentials</p>
          <h2
            id="education-heading"
            className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F4F4F0] sm:text-4xl"
          >
            Academic Foundation &amp; Certification
          </h2>
        </motion.div>

        {/* Compact Dual-Card Row */}
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
          {/* Degree Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <SpotlightCard className="h-full p-6 sm:p-8">
              <div className="flex h-full flex-col justify-between gap-6">
                <div>
                  <div className="flex items-center justify-between gap-4 font-mono text-xs text-[#8E94A0]">
                    <span className="text-[#E5A93C]">Academic Degree</span>
                    <span className="tabular-nums">{EDUCATION.year}</span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold leading-snug text-[#F4F4F0]">
                    {EDUCATION.degree}
                  </h3>
                  <p className="mt-2 text-sm text-[#8E94A0]">{EDUCATION.institution}</p>
                </div>

                <div className="flex items-baseline justify-between border-t border-white/[0.07] pt-4">
                  <span className="font-mono text-xs text-[#8E94A0]">Academic Standing</span>
                  <span className="font-mono text-lg font-medium tabular-nums text-[#E5A93C]">
                    {EDUCATION.score}
                  </span>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* SAP Certification Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <SpotlightCard className="h-full p-6 sm:p-8">
              <div className="flex h-full flex-col justify-between gap-6">
                <div>
                  <div className="flex items-center justify-between gap-4 font-mono text-xs text-[#8E94A0]">
                    <span className="text-[#4CC9F0]">{CERTIFICATION.label}</span>
                    <span>2211</span>
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold leading-snug text-[#F4F4F0]">
                    {CERTIFICATION.title}
                  </h3>
                </div>

                <div className="flex items-baseline justify-between border-t border-white/[0.07] pt-4">
                  <span className="font-mono text-xs text-[#8E94A0]">Credential Scope</span>
                  <span className="font-mono text-xs text-[#4CC9F0]">
                    SAP Commerce Cloud
                  </span>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
