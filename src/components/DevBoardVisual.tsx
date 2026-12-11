import { useState } from 'react';

interface DevBoardVisualProps {
  activeLayer: string | null;
  mode: 'overview' | 'architecture';
}

export function DevBoardVisual({ activeLayer, mode }: DevBoardVisualProps) {
  const [hovered, setHovered] = useState(false);

  const isKanbanFocused = activeLayer === 'kanban-core';
  const isAiFocused = activeLayer === 'ai-pipeline';
  const isSpaFocused = activeLayer === 'spa-shell';

  // Branching activates on hover OR when AI pipeline layer is selected
  const isBranching = hovered || isAiFocused;

  const kanbanOpacity = activeLayer && !isKanbanFocused && !isBranching ? 0.52 : 1;
  const aiOpacity = activeLayer && !isAiFocused && !hovered ? 0.55 : 1;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => setHovered((prev) => !prev)}
      role="region"
      aria-label="Interactive DevBoard Kanban-to-AI Architecture Diagram"
      className="group relative flex h-full min-h-[370px] cursor-pointer flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#090B10]/90 p-5 transition-colors duration-200 hover:border-[#4CC9F0]/30 sm:p-6"
    >
      {/* Subtle Architectural Grid Inside Diagram */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '26px 26px',
        }}
      />

      {/* Top Architectural Header */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/[0.07] pb-3 font-mono text-[11px] text-[#8E94A0]">
        <span>DevBoard · Kanban-to-AI Flow</span>
        <span className={isBranching ? 'text-[#4CC9F0]' : 'text-[#E5A93C]'}>
          {isBranching
            ? 'AI Branching Active'
            : mode === 'architecture'
              ? 'Architecture Map'
              : 'Hover to Branch'}
        </span>
      </div>

      {/* Stylized Animated Dark-Mode Mini Kanban-to-AI Visual Diagram */}
      <div className="relative z-10 my-3 flex flex-1 items-center justify-center">
        <svg
          viewBox="0 0 440 318"
          className="h-auto w-full max-w-[440px]"
          fill="none"
          role="img"
          aria-label="Animated Kanban diagram with Backlog, AI Breakdown, and In Progress columns connected to an AI Assistant node that branches into sub-tasks on hover"
        >
          <defs>
            <filter id="devboard-cyan-glow" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="3.2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="devboard-amber-glow" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <linearGradient id="ai-pulse-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4CC9F0" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#E5A93C" stopOpacity="0.85" />
            </linearGradient>
            <linearGradient id="glass-col-fill" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.04)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.01)" />
            </linearGradient>

            {/* Primary Pulse Path: AI Assistant Node -> AI Breakdown Entry */}
            <path id="path-ai-entry" d="M 220 58 L 220 98" />

            {/* Branching Paths: AI Breakdown Hub -> 3 Sub-Task Cards */}
            <path id="path-branch-1" d="M 220 98 C 220 116, 178 122, 178 142" />
            <path id="path-branch-2" d="M 220 98 C 220 124, 220 156, 220 190" />
            <path id="path-branch-3" d="M 220 98 C 220 132, 260 198, 260 238" />

            {/* Kanban Flow: Backlog Feature -> AI Assistant & AI Breakdown -> In Progress */}
            <path id="path-backlog-to-ai" d="M 80 144 C 80 96, 118 42, 152 42" />
            <path id="path-breakdown-to-progress" d="M 280 162 C 302 162, 304 142, 316 142" />
          </defs>

          {/* Outer SPA Subtle Frame Highlight */}
          <rect
            x="6"
            y="6"
            width="428"
            height="306"
            rx="10"
            stroke={isSpaFocused ? 'rgba(229,169,60,0.45)' : 'rgba(255,255,255,0.05)'}
            strokeWidth="1"
          />

          {/* TOP: AI ASSISTANT NODE */}
          <g style={{ opacity: aiOpacity, transition: 'opacity 220ms ease' }}>
            {/* Soft aura behind AI node when branching */}
            <ellipse
              cx="220"
              cy="38"
              rx={isBranching ? '78' : '64'}
              ry={isBranching ? '24' : '18'}
              fill={isBranching ? 'rgba(76, 201, 240, 0.11)' : 'rgba(76, 201, 240, 0.045)'}
              style={{ transition: 'all 260ms ease' }}
            />

            {/* Glass Node Box */}
            <rect
              x="148"
              y="18"
              width="144"
              height="40"
              rx="10"
              fill="rgba(14, 18, 26, 0.92)"
              stroke={isBranching ? '#4CC9F0' : 'rgba(76, 201, 240, 0.42)'}
              strokeWidth={isBranching ? '1.25' : '1'}
              style={{ transition: 'stroke 220ms ease' }}
            />

            {/* Geometric Prism Emblem inside AI Assistant */}
            <polygon
              points="168,29 176,34 176,42 168,47 160,42 160,34"
              fill="rgba(76, 201, 240, 0.14)"
              stroke="#4CC9F0"
              strokeWidth="1"
            />
            <circle cx="168" cy="38" r="2.2" fill="#4CC9F0" filter="url(#devboard-cyan-glow)" />

            <text
              x="185"
              y="36"
              fill="#F4F4F0"
              fontSize="9.5"
              fontWeight="500"
              fontFamily="JetBrains Mono, monospace"
            >
              AI Assistant
            </text>
            <text
              x="185"
              y="48"
              fill="#4CC9F0"
              fontSize="7.5"
              fontFamily="JetBrains Mono, monospace"
            >
              OpenAI API · Prompt Engine
            </text>
          </g>

          {/* CONNECTING HAIRLINES & ANIMATED PULSES */}
          <g>
            {/* Backlog -> AI Assistant Input Spline */}
            <use
              href="#path-backlog-to-ai"
              stroke="rgba(229, 169, 60, 0.34)"
              strokeWidth="1"
              strokeDasharray="3 4"
              className="animate-dash-flow"
            />
            <circle r="2.3" fill="#E5A93C" filter="url(#devboard-amber-glow)">
              <animateMotion dur="3.4s" repeatCount="indefinite" rotate="auto">
                <mpath href="#path-backlog-to-ai" />
              </animateMotion>
            </circle>

            {/* Primary Trunk: AI Assistant -> AI Breakdown Column */}
            <use
              href="#path-ai-entry"
              stroke={isBranching ? '#4CC9F0' : 'rgba(76, 201, 240, 0.55)'}
              strokeWidth={isBranching ? '1.35' : '1.1'}
            />
            {/* Continuous glowing pulse down trunk */}
            <circle r="3" fill="#4CC9F0" filter="url(#devboard-cyan-glow)">
              <animateMotion dur="1.7s" repeatCount="indefinite">
                <mpath href="#path-ai-entry" />
              </animateMotion>
            </circle>

            {/* Branching Splines Inside/To AI Breakdown Sub-Tasks (illuminate on hover) */}
            <g
              style={{
                opacity: isBranching ? 1 : 0.25,
                transition: 'opacity 260ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <use
                href="#path-branch-1"
                stroke="url(#ai-pulse-stroke)"
                strokeWidth={isBranching ? '1.2' : '0.8'}
                strokeDasharray={isBranching ? 'none' : '2 3'}
              />
              <use
                href="#path-branch-2"
                stroke="url(#ai-pulse-stroke)"
                strokeWidth={isBranching ? '1.2' : '0.8'}
                strokeDasharray={isBranching ? 'none' : '2 3'}
              />
              <use
                href="#path-branch-3"
                stroke="url(#ai-pulse-stroke)"
                strokeWidth={isBranching ? '1.2' : '0.8'}
                strokeDasharray={isBranching ? 'none' : '2 3'}
              />

              {/* Branching Pulses Traveling Into Each Sub-Task Card */}
              {isBranching && (
                <>
                  <circle r="2.4" fill="#4CC9F0" filter="url(#devboard-cyan-glow)">
                    <animateMotion dur="1.35s" repeatCount="indefinite" begin="0s">
                      <mpath href="#path-branch-1" />
                    </animateMotion>
                  </circle>
                  <circle r="2.4" fill="#E5A93C" filter="url(#devboard-amber-glow)">
                    <animateMotion dur="1.55s" repeatCount="indefinite" begin="0.2s">
                      <mpath href="#path-branch-2" />
                    </animateMotion>
                  </circle>
                  <circle r="2.4" fill="#4CC9F0" filter="url(#devboard-cyan-glow)">
                    <animateMotion dur="1.75s" repeatCount="indefinite" begin="0.4s">
                      <mpath href="#path-branch-3" />
                    </animateMotion>
                  </circle>
                </>
              )}
            </g>

            {/* AI Breakdown -> In Progress (@dnd-kit handoff arc) */}
            <use
              href="#path-breakdown-to-progress"
              stroke={isKanbanFocused || isBranching ? '#E5A93C' : 'rgba(229, 169, 60, 0.42)'}
              strokeWidth="1.1"
              strokeDasharray="3 3"
              className="animate-dash-flow"
            />
            <circle r="2.4" fill="#E5A93C" filter="url(#devboard-amber-glow)">
              <animateMotion dur="2.2s" repeatCount="indefinite">
                <mpath href="#path-breakdown-to-progress" />
              </animateMotion>
            </circle>
          </g>

          {/* 3 SLEEK GLASS KANBAN COLUMNS */}

          {/* COLUMN 1: BACKLOG */}
          <g style={{ opacity: kanbanOpacity, transition: 'opacity 220ms ease' }}>
            <rect
              x="20"
              y="98"
              width="120"
              height="198"
              rx="8"
              fill="url(#glass-col-fill)"
              stroke="rgba(255,255,255,0.09)"
              strokeWidth="1"
            />
            <text
              x="32"
              y="117"
              fill="#8E94A0"
              fontSize="8.5"
              fontWeight="500"
              fontFamily="JetBrains Mono, monospace"
            >
              BACKLOG
            </text>
            <line x1="28" y1="125" x2="132" y2="125" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />

            {/* Epic Feature Card */}
            <rect
              x="30"
              y="136"
              width="100"
              height="52"
              rx="6"
              fill="rgba(16, 19, 27, 0.9)"
              stroke="rgba(229, 169, 60, 0.42)"
              strokeWidth="1"
            />
            <circle cx="40" cy="149" r="2.2" fill="#E5A93C" />
            <text
              x="47"
              y="152"
              fill="#F4F4F0"
              fontSize="7.5"
              fontFamily="JetBrains Mono, monospace"
            >
              Feature Brief
            </text>
            <line x1="38" y1="164" x2="114" y2="164" stroke="rgba(244,244,240,0.42)" strokeWidth="1.4" strokeLinecap="round" />
            <line x1="38" y1="174" x2="94" y2="174" stroke="rgba(142,148,160,0.38)" strokeWidth="1.2" strokeLinecap="round" />

            {/* Secondary Backlog Card */}
            <rect
              x="30"
              y="198"
              width="100"
              height="40"
              rx="6"
              fill="rgba(16, 19, 27, 0.72)"
              stroke="rgba(255,255,255,0.07)"
              strokeWidth="1"
            />
            <line x1="38" y1="213" x2="108" y2="213" stroke="rgba(244,244,240,0.3)" strokeWidth="1.3" strokeLinecap="round" />
            <line x1="38" y1="223" x2="82" y2="223" stroke="rgba(142,148,160,0.28)" strokeWidth="1.1" strokeLinecap="round" />
          </g>

          {/* COLUMN 2: AI BREAKDOWN */}
          <g style={{ opacity: aiOpacity, transition: 'opacity 220ms ease' }}>
            <rect
              x="154"
              y="98"
              width="132"
              height="198"
              rx="8"
              fill={isBranching ? 'rgba(76, 201, 240, 0.035)' : 'url(#glass-col-fill)'}
              stroke={isBranching ? 'rgba(76, 201, 240, 0.45)' : 'rgba(76, 201, 240, 0.18)'}
              strokeWidth="1"
              style={{ transition: 'all 240ms ease' }}
            />
            <circle cx="220" cy="98" r="3" fill="#4CC9F0" filter="url(#devboard-cyan-glow)" />
            <text
              x="166"
              y="117"
              fill="#4CC9F0"
              fontSize="8.5"
              fontWeight="500"
              fontFamily="JetBrains Mono, monospace"
            >
              AI BREAKDOWN
            </text>
            <line x1="162" y1="125" x2="278" y2="125" stroke="rgba(76,201,240,0.14)" strokeWidth="1" />

            {/* Sub-task Card 1: User Story */}
            <g
              style={{
                transform: isBranching ? 'translateY(0px)' : 'translateY(4px)',
                opacity: isBranching ? 1 : 0.72,
                transition: 'all 240ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <rect
                x="164"
                y="136"
                width="112"
                height="40"
                rx="6"
                fill="rgba(14, 20, 28, 0.94)"
                stroke={isBranching ? '#4CC9F0' : 'rgba(76, 201, 240, 0.28)'}
                strokeWidth="1"
              />
              <text
                x="173"
                y="151"
                fill="#4CC9F0"
                fontSize="7.2"
                fontFamily="JetBrains Mono, monospace"
              >
                01 · User Story
              </text>
              <line x1="173" y1="163" x2="256" y2="163" stroke="rgba(244,244,240,0.5)" strokeWidth="1.3" strokeLinecap="round" />
            </g>

            {/* Sub-task Card 2: Sub-Tasks */}
            <g
              style={{
                transform: isBranching ? 'translateY(0px)' : 'translateY(8px)',
                opacity: isBranching ? 1 : 0.56,
                transition: 'all 280ms cubic-bezier(0.16, 1, 0.3, 1) 40ms',
              }}
            >
              <rect
                x="164"
                y="186"
                width="112"
                height="40"
                rx="6"
                fill="rgba(14, 20, 28, 0.94)"
                stroke={isBranching ? '#E5A93C' : 'rgba(229, 169, 60, 0.24)'}
                strokeWidth="1"
              />
              <text
                x="173"
                y="201"
                fill="#E5A93C"
                fontSize="7.2"
                fontFamily="JetBrains Mono, monospace"
              >
                02 · Sub-Tasks
              </text>
              <line x1="173" y1="213" x2="246" y2="213" stroke="rgba(244,244,240,0.45)" strokeWidth="1.3" strokeLinecap="round" />
            </g>

            {/* Sub-task Card 3: Acceptance Criteria */}
            <g
              style={{
                transform: isBranching ? 'translateY(0px)' : 'translateY(12px)',
                opacity: isBranching ? 1 : 0.42,
                transition: 'all 320ms cubic-bezier(0.16, 1, 0.3, 1) 80ms',
              }}
            >
              <rect
                x="164"
                y="236"
                width="112"
                height="44"
                rx="6"
                fill="rgba(14, 20, 28, 0.94)"
                stroke={isBranching ? '#4CC9F0' : 'rgba(255, 255, 255, 0.1)'}
                strokeWidth="1"
              />
              <text
                x="173"
                y="251"
                fill="#F4F4F0"
                fontSize="7.2"
                fontFamily="JetBrains Mono, monospace"
              >
                03 · Acceptance
              </text>
              <line x1="173" y1="263" x2="254" y2="263" stroke="rgba(76,201,240,0.55)" strokeWidth="1.2" strokeLinecap="round" />
              <line x1="173" y1="271" x2="226" y2="271" stroke="rgba(142,148,160,0.4)" strokeWidth="1.1" strokeLinecap="round" />
            </g>
          </g>

          {/* COLUMN 3: IN PROGRESS */}
          <g style={{ opacity: kanbanOpacity, transition: 'opacity 220ms ease' }}>
            <rect
              x="300"
              y="98"
              width="120"
              height="198"
              rx="8"
              fill="url(#glass-col-fill)"
              stroke={isKanbanFocused ? 'rgba(229,169,60,0.55)' : 'rgba(255,255,255,0.09)'}
              strokeWidth="1"
            />
            <text
              x="312"
              y="117"
              fill="#E5A93C"
              fontSize="8.5"
              fontWeight="500"
              fontFamily="JetBrains Mono, monospace"
            >
              IN PROGRESS
            </text>
            <line x1="308" y1="125" x2="412" y2="125" stroke="rgba(229,169,60,0.16)" strokeWidth="1" />

            {/* Active @dnd-kit Card */}
            <g
              style={{
                transform: isBranching || isKanbanFocused ? 'translateY(-3px)' : 'translateY(0px)',
                transition: 'transform 220ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <rect
                x="310"
                y="136"
                width="100"
                height="56"
                rx="6"
                fill="rgba(229, 169, 60, 0.08)"
                stroke="#E5A93C"
                strokeWidth="1.15"
              />
              <text
                x="319"
                y="151"
                fill="#E5A93C"
                fontSize="7.2"
                fontFamily="JetBrains Mono, monospace"
              >
                @dnd-kit Active
              </text>
              <line x1="319" y1="164" x2="394" y2="164" stroke="#F4F4F0" strokeWidth="1.4" strokeLinecap="round" />
              <line x1="319" y1="175" x2="372" y2="175" stroke="rgba(229,169,60,0.68)" strokeWidth="1.2" strokeLinecap="round" />
            </g>

            {/* Unblock Suggestion Card */}
            <rect
              x="310"
              y="202"
              width="100"
              height="44"
              rx="6"
              fill="rgba(16, 19, 27, 0.85)"
              stroke="rgba(76, 201, 240, 0.3)"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <text
              x="319"
              y="219"
              fill="#4CC9F0"
              fontSize="7"
              fontFamily="JetBrains Mono, monospace"
            >
              AI Error Fix
            </text>
            <line x1="319" y1="231" x2="386" y2="231" stroke="rgba(142,148,160,0.45)" strokeWidth="1.2" strokeLinecap="round" />
          </g>
        </svg>
      </div>

      {/* Bottom Interactive Status Line */}
      <div className="relative z-10 flex items-center justify-between border-t border-white/[0.07] pt-3 font-mono text-[11px] text-[#8E94A0]">
        <span>
          {isBranching
            ? 'AI Assistant decomposing feature into stories & sub-tasks'
            : activeLayer === 'kanban-core'
              ? 'Focus: @dnd-kit Drag & Collision Layer'
              : activeLayer === 'spa-shell'
                ? 'Focus: React SPA & Responsive UI'
                : 'Hover or tap diagram to preview AI task branching'}
        </span>
      </div>
    </div>
  );
}
