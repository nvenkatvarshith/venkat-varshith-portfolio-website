import { useState } from 'react';
import { motion } from 'motion/react';
import { SKILL_GROUPS } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';
import {
  ARCH_NODES,
  StackArchitectureDiagram,
} from './StackArchitectureDiagram';

const BENTO_SPANS = [
  'lg:col-span-7',
  'lg:col-span-5',
  'lg:col-span-5',
  'lg:col-span-7',
];

export function SkillsSection() {
  const [activeNodeId, setActiveNodeId] = useState<string | null>(null);
  const [hoveredGroupId, setHoveredGroupId] = useState<string | null>(null);

  const activeNode = ARCH_NODES.find((n) => n.id === activeNodeId) ?? null;

  return (
    <section id="stack" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-end"
        >
          <div>
            <p className="font-mono text-xs text-[#E5A93C]">03. Technical Arsenal</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F4F4F0] sm:text-4xl">
              Engineering Stack &amp; Capabilities
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#8E94A0]">
            Structured across enterprise Java backends, cloud commerce architecture, modern React interfaces, and applied AI systems.
          </p>
        </motion.div>

        {/* Interactive System Architecture Stack Visualizer */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <StackArchitectureDiagram
            activeNodeId={activeNodeId}
            hoveredGroupId={hoveredGroupId}
            onHoverNode={setActiveNodeId}
          />
        </motion.div>

        {/* Architectural 4-Card Bento Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {SKILL_GROUPS.map((group, idx) => {
            const isAmber = group.accent === 'amber';
            const spanClass = BENTO_SPANS[idx] ?? 'lg:col-span-6';
            const isMatchedByNode = activeNode
              ? activeNode.skillGroupIds.includes(group.id)
              : false;
            const isDimmedByNode = Boolean(activeNode) && !isMatchedByNode;

            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                onMouseEnter={() => setHoveredGroupId(group.id)}
                onMouseLeave={() => setHoveredGroupId(null)}
                className={`${spanClass} transition-opacity duration-200 ${
                  isDimmedByNode ? 'opacity-45' : 'opacity-100'
                }`}
              >
                <SpotlightCard
                  className={`h-full p-6 transition-all duration-200 sm:p-8 ${
                    isMatchedByNode
                      ? isAmber
                        ? '!border-[#E5A93C]/70 shadow-[0_0_28px_rgba(229,169,60,0.12)]'
                        : '!border-[#4CC9F0]/70 shadow-[0_0_28px_rgba(76,201,240,0.12)]'
                      : ''
                  }`}
                >
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between border-b border-white/[0.07] pb-4">
                        <h3 className="font-mono text-xs font-medium tracking-[0.14em] text-[#F4F4F0] uppercase">
                          {group.label}
                        </h3>
                        <span
                          className={`font-mono text-[11px] tabular-nums ${
                            isAmber ? 'text-[#E5A93C]' : 'text-[#4CC9F0]'
                          }`}
                        >
                          {group.code}
                        </span>
                      </div>

                      {/* Clean Architectural Skill Matrix (Zero Progress Bars, Zero Pill Soup) */}
                      <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-3.5 sm:grid-cols-2">
                        {group.items.map((skill, sIdx) => (
                          <li
                            key={skill}
                            className="group flex items-baseline gap-3 border-b border-white/[0.05] pb-3 transition-colors duration-150 hover:border-white/15"
                          >
                            <span
                              className={`font-mono text-[11px] tabular-nums transition-colors ${
                                isAmber
                                  ? 'text-[#E5A93C]/70 group-hover:text-[#E5A93C]'
                                  : 'text-[#4CC9F0]/70 group-hover:text-[#4CC9F0]'
                              }`}
                            >
                              0{sIdx + 1}
                            </span>
                            <span className="text-sm font-medium text-[#E4E6EC] transition-colors group-hover:text-[#F4F4F0]">
                              {skill}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
