import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, ChevronDown, ChevronUp, Github, Layers } from 'lucide-react';
import { PROJECTS, SPRINT_PIPELINE, type Project } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';
import { DevBoardVisual } from './DevBoardVisual';

const HIGHLIGHT_TO_LAYER: Record<number, string> = {
  0: 'kanban-core',
  1: 'ai-pipeline',
  2: 'ai-pipeline',
  3: 'spa-shell',
};

function FeaturedProjectCard({ project }: { project: Project }) {
  const [viewMode, setViewMode] = useState<'overview' | 'architecture'>('overview');
  const [activeLayer, setActiveLayer] = useState<string | null>(null);
  const [expandedAll, setExpandedAll] = useState(true);

  const visibleHighlights = expandedAll ? project.highlights : project.highlights.slice(0, 2);

  return (
    <SpotlightCard className="p-6 sm:p-8 lg:p-10">
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Editorial Column */}
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            {/* Clean Unboxed Metadata Line */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-[#8E94A0]">
                <span className="text-[#E5A93C]">{project.status}</span>
                <span aria-hidden="true">·</span>
                <span>{project.category}</span>
              </div>

              {/* Interactive Segmented Switcher: Overview vs Technical Architecture */}
              {project.architectureLayers && project.architectureLayers.length > 0 && (
                <div
                  role="tablist"
                  aria-label="Project inspection view"
                  className="inline-flex items-center rounded-lg border border-white/[0.08] bg-[#07080A]/80 p-1"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={viewMode === 'overview'}
                    onClick={() => {
                      setViewMode('overview');
                      setActiveLayer(null);
                    }}
                    className={`cursor-pointer rounded-md px-3 py-1.5 font-mono text-xs transition-colors duration-150 whitespace-nowrap ${
                      viewMode === 'overview'
                        ? 'bg-[#E5A93C] font-medium text-[#07080A]'
                        : 'text-[#8E94A0] hover:text-[#F4F4F0]'
                    }`}
                  >
                    Overview
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={viewMode === 'architecture'}
                    onClick={() => {
                      setViewMode('architecture');
                      setActiveLayer(project.architectureLayers?.[0]?.id ?? null);
                    }}
                    className={`cursor-pointer rounded-md px-3 py-1.5 font-mono text-xs transition-colors duration-150 whitespace-nowrap ${
                      viewMode === 'architecture'
                        ? 'bg-[#4CC9F0] font-medium text-[#07080A]'
                        : 'text-[#8E94A0] hover:text-[#F4F4F0]'
                    }`}
                  >
                    Technical Architecture
                  </button>
                </div>
              )}
            </div>

            {/* Project Title */}
            <h3 className="mt-5 font-display text-2xl font-bold leading-snug tracking-tight text-[#F4F4F0] sm:text-3xl">
              {project.title}
            </h3>

            {/* Interactive Tab Content */}
            {viewMode === 'overview' ? (
              <div className="mt-6">
                <ul className="space-y-4">
                  {visibleHighlights.map((highlight, idx) => {
                    const mappedLayer = HIGHLIGHT_TO_LAYER[idx] ?? null;
                    const isHovered = activeLayer !== null && activeLayer === mappedLayer;
                    return (
                      <li
                        key={idx}
                        onMouseEnter={() => setActiveLayer(mappedLayer)}
                        onMouseLeave={() => setActiveLayer(null)}
                        className={`group flex gap-3.5 rounded-lg p-2.5 -mx-2.5 transition-colors duration-150 ${
                          isHovered ? 'bg-white/[0.03]' : 'hover:bg-white/[0.025]'
                        }`}
                      >
                        <span className="mt-1 font-mono text-xs tabular-nums text-[#E5A93C]">
                          0{idx + 1}
                        </span>
                        <p className="text-sm leading-[1.7] text-[#C8CDD6] sm:text-[15px]">
                          {highlight}
                        </p>
                      </li>
                    );
                  })}
                </ul>

                {project.highlights.length > 2 && (
                  <button
                    type="button"
                    onClick={() => setExpandedAll((prev) => !prev)}
                    className="mt-4 inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs text-[#8E94A0] transition-colors hover:text-[#E5A93C]"
                  >
                    {expandedAll ? (
                      <>
                        <span>Compact highlights</span>
                        <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                      </>
                    ) : (
                      <>
                        <span>Show all {project.highlights.length} engineering highlights</span>
                        <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                      </>
                    )}
                  </button>
                )}
              </div>
            ) : (
              <div className="mt-6 space-y-3">
                {project.architectureLayers?.map((layer) => {
                  const selected = activeLayer === layer.id;
                  const accentColor =
                    layer.accent === 'amber' ? 'text-[#E5A93C]' : 'text-[#4CC9F0]';
                  const activeBorder =
                    layer.accent === 'amber'
                      ? 'border-[#E5A93C]/50 bg-[#E5A93C]/[0.05]'
                      : 'border-[#4CC9F0]/50 bg-[#4CC9F0]/[0.05]';

                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setActiveLayer(layer.id)}
                      onMouseEnter={() => setActiveLayer(layer.id)}
                      className={`w-full cursor-pointer rounded-xl border p-4 text-left transition-all duration-150 ${
                        selected
                          ? activeBorder
                          : 'border-white/[0.07] bg-white/[0.015] hover:border-white/15'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-display text-sm font-semibold text-[#F4F4F0]">
                          {layer.label}
                        </span>
                        <span className={`font-mono text-xs ${accentColor}`}>
                          {layer.component}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[#8E94A0]">
                        {layer.detail}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Unboxed Technical Stack Footer */}
          <div className="mt-8 border-t border-white/[0.08] pt-6">
            <div className="font-mono text-[11px] text-[#8E94A0]">Stack</div>
            <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 font-mono text-xs text-[#F4F4F0]">
              {project.techStack.map((tech, idx) => (
                <span key={tech} className="inline-flex items-center gap-2.5">
                  <span>{tech}</span>
                  {idx < project.techStack.length - 1 && (
                    <span aria-hidden="true" className="text-white/25">
                      /
                    </span>
                  )}
                </span>
              ))}
            </div>

            {(project.githubUrl || project.liveUrl) && (
              <div className="mt-5 flex flex-wrap items-center gap-4">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-mono text-xs text-[#F4F4F0] transition-colors hover:text-[#E5A93C]"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Source Repository</span>
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-[#4CC9F0] transition-colors hover:text-[#F4F4F0]"
                  >
                    <span>Live Deployment</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Architectural Visual Column */}
        <div className="lg:col-span-5">
          <DevBoardVisual activeLayer={activeLayer} mode={viewMode} />
        </div>
      </div>
    </SpotlightCard>
  );
}

function StandardProjectCard({ project }: { project: Project }) {
  return (
    <SpotlightCard className="flex flex-col justify-between p-6 sm:p-7">
      <div>
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-[#8E94A0]">
          <span className="text-[#4CC9F0]">{project.status}</span>
          <span aria-hidden="true">·</span>
          <span>{project.category}</span>
        </div>

        <h3 className="mt-3 font-display text-xl font-bold text-[#F4F4F0]">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#8E94A0]">
          {project.subtitle}
        </p>

        <ul className="mt-5 space-y-2.5">
          {project.highlights.map((item, idx) => (
            <li key={idx} className="flex gap-3 text-sm leading-relaxed text-[#C8CDD6]">
              <span className="mt-0.5 font-mono text-xs tabular-nums text-[#E5A93C]">
                0{idx + 1}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 border-t border-white/[0.08] pt-4">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-[#F4F4F0]">
          {project.techStack.map((tech, idx) => (
            <span key={tech} className="inline-flex items-center gap-2">
              <span>{tech}</span>
              {idx < project.techStack.length - 1 && (
                <span aria-hidden="true" className="text-white/25">
                  /
                </span>
              )}
            </span>
          ))}
        </div>

        {(project.githubUrl || project.liveUrl) && (
          <div className="mt-4 flex flex-wrap items-center gap-4">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[#F4F4F0] transition-colors hover:text-[#E5A93C]"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs text-[#4CC9F0] transition-colors hover:text-[#F4F4F0]"
              >
                <span>Live</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </div>
    </SpotlightCard>
  );
}

export function ProjectsSection() {
  const featuredProject = PROJECTS.find((p) => p.featured) ?? PROJECTS[0];
  const additionalProjects = PROJECTS.filter((p) => p.id !== featuredProject?.id);

  return (
    <section id="work" className="relative scroll-mt-24 py-20 sm:py-28">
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
            <p className="font-mono text-xs text-[#E5A93C]">01. Selected Work</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F4F4F0] sm:text-4xl">
              Flagship Project Showcase
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#8E94A0]">
            Engineered with clean component architecture, interactive state mechanics, and applied AI workflows.
          </p>
        </motion.div>

        {/* Featured Editorial Showcase */}
        {featuredProject && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <FeaturedProjectCard project={featuredProject} />
          </motion.div>
        )}

        {/* Automatic Grid Expansion When Additional Projects Are Added to portfolioData.ts */}
        {additionalProjects.length > 0 && (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {additionalProjects.map((project) => (
              <StandardProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}

        {/* Understated "Currently Building // Sprint Pipeline" Glass Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8"
        >
          <SpotlightCard className="p-6 sm:p-7">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2.5 font-mono text-xs tracking-wide text-[#4CC9F0]">
                  <Layers className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{SPRINT_PIPELINE.kicker}</span>
                </div>
                <h3 className="mt-2.5 font-display text-lg font-semibold text-[#F4F4F0] sm:text-xl">
                  {SPRINT_PIPELINE.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#8E94A0]">
                  {SPRINT_PIPELINE.description}
                </p>
              </div>

              <div className="flex flex-col gap-2 border-t border-white/[0.07] pt-4 lg:min-w-[260px] lg:border-t-0 lg:border-l lg:pt-0 lg:pl-7">
                <span className="font-mono text-[11px] text-[#8E94A0]">Upcoming Focus</span>
                <div className="space-y-1.5 font-mono text-xs text-[#D2D6DE]">
                  {SPRINT_PIPELINE.focusAreas.map((area) => (
                    <div key={area} className="flex items-center gap-2">
                      <span aria-hidden="true" className="text-[#E5A93C]">
                        —
                      </span>
                      <span>{area}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
