import { SpotlightCard } from './SpotlightCard';

export interface ArchNode {
  id: string;
  title: string;
  role: string;
  accent: 'amber' | 'cyan';
  skillGroupIds: string[];
}

export const ARCH_NODES: ArchNode[] = [
  {
    id: 'react-ts',
    title: 'React / TypeScript',
    role: 'Client Interface',
    accent: 'amber',
    skillGroupIds: ['frontend'],
  },
  {
    id: 'rest-occ',
    title: 'REST / OCC APIs',
    role: 'API Gateway Layer',
    accent: 'cyan',
    skillGroupIds: ['enterprise-cloud', 'backend-core'],
  },
  {
    id: 'java-spring',
    title: 'Java / Spring Boot',
    role: 'Core Backend Engine',
    accent: 'amber',
    skillGroupIds: ['backend-core'],
  },
  {
    id: 'sql-aws',
    title: 'SQL & AWS',
    role: 'Data & Cloud Infra',
    accent: 'cyan',
    skillGroupIds: ['enterprise-cloud', 'backend-core'],
  },
  {
    id: 'openai-rag',
    title: 'OpenAI / RAG / LangChain',
    role: 'Applied AI Pipeline',
    accent: 'cyan',
    skillGroupIds: ['applied-ai'],
  },
];

interface StackArchitectureDiagramProps {
  activeNodeId: string | null;
  hoveredGroupId: string | null;
  onHoverNode: (nodeId: string | null) => void;
}

export function StackArchitectureDiagram({
  activeNodeId,
  hoveredGroupId,
  onHoverNode,
}: StackArchitectureDiagramProps) {
  const isNodeHighlighted = (node: ArchNode) => {
    if (activeNodeId) return activeNodeId === node.id;
    if (hoveredGroupId) return node.skillGroupIds.includes(hoveredGroupId);
    return false;
  };

  const hasActiveFilter = Boolean(activeNodeId || hoveredGroupId);

  const mainNodes = ARCH_NODES.slice(0, 4);
  const aiNode = ARCH_NODES[4];

  return (
    <SpotlightCard className="mb-8 p-5 sm:p-7">
      {/* Header Row */}
      <div className="mb-5 flex flex-col justify-between gap-2 border-b border-white/[0.07] pb-4 sm:flex-row sm:items-center">
        <div>
          <span className="font-mono text-xs tracking-wide text-[#F4F4F0]">
            System Architecture Flow
          </span>
          <p className="mt-1 font-mono text-[11px] text-[#8E94A0]">
            Hover or select any node to highlight its matching capability group below
          </p>
        </div>
        <div className="flex items-center gap-4 font-mono text-[11px] text-[#8E94A0]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#E5A93C]" aria-hidden="true" />
            <span>Core Pipeline</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#4CC9F0]" aria-hidden="true" />
            <span>AI &amp; Cloud Layer</span>
          </span>
        </div>
      </div>

      {/* Desktop & Tablet Precision Node-Flow Diagram */}
      <div className="relative hidden md:block">
        <svg
          viewBox="0 0 1000 236"
          className="h-auto w-full"
          fill="none"
          role="img"
          aria-label="Interactive system architecture diagram connecting React/TypeScript to REST/OCC APIs to Java/Spring Boot to SQL and AWS, with OpenAI/RAG/LangChain feeding into Java/Spring Boot"
        >
          <defs>
            <filter id="arch-amber-glow" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="3.2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="arch-cyan-glow" x="-60%" y="-60%" width="220%" height="220%">
              <feGaussianBlur stdDeviation="3.2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Connecting Flow Paths */}
            <path id="flow-1-2" d="M 216 62 L 274 62" />
            <path id="flow-2-3" d="M 476 62 L 534 62" />
            <path id="flow-3-4" d="M 736 62 L 794 62" />
            {/* Parallel Intelligence Path: OpenAI / RAG / LangChain -> Java / Spring Boot */}
            <path id="flow-ai-backend" d="M 635 162 L 635 102" />
            {/* Subtle return context line from API Gateway to AI Pipeline */}
            <path id="flow-api-ai" d="M 375 100 C 375 192, 438 192, 504 192" />
          </defs>

          {/* Subtle Blueprint Reference Line */}
          <line
            x1="20"
            y1="62"
            x2="980"
            y2="62"
            stroke="rgba(255,255,255,0.035)"
            strokeWidth="1"
          />

          {/* Connector 1 -> 2 */}
          <use
            href="#flow-1-2"
            stroke={
              isNodeHighlighted(mainNodes[0]) || isNodeHighlighted(mainNodes[1])
                ? '#E5A93C'
                : 'rgba(229, 169, 60, 0.35)'
            }
            strokeWidth="1.25"
            style={{ transition: 'stroke 180ms ease' }}
          />
          <polygon points="274,62 267,58 267,66" fill="#E5A93C" opacity="0.8" />
          <circle r="3" fill="#E5A93C" filter="url(#arch-amber-glow)">
            <animateMotion dur="2.1s" repeatCount="indefinite" begin="0s">
              <mpath href="#flow-1-2" />
            </animateMotion>
          </circle>

          {/* Connector 2 -> 3 */}
          <use
            href="#flow-2-3"
            stroke={
              isNodeHighlighted(mainNodes[1]) || isNodeHighlighted(mainNodes[2])
                ? '#E5A93C'
                : 'rgba(229, 169, 60, 0.35)'
            }
            strokeWidth="1.25"
            style={{ transition: 'stroke 180ms ease' }}
          />
          <polygon points="534,62 527,58 527,66" fill="#E5A93C" opacity="0.8" />
          <circle r="3" fill="#E5A93C" filter="url(#arch-amber-glow)">
            <animateMotion dur="2.1s" repeatCount="indefinite" begin="0.55s">
              <mpath href="#flow-2-3" />
            </animateMotion>
          </circle>

          {/* Connector 3 -> 4 */}
          <use
            href="#flow-3-4"
            stroke={
              isNodeHighlighted(mainNodes[2]) || isNodeHighlighted(mainNodes[3])
                ? '#4CC9F0'
                : 'rgba(76, 201, 240, 0.35)'
            }
            strokeWidth="1.25"
            style={{ transition: 'stroke 180ms ease' }}
          />
          <polygon points="794,62 787,58 787,66" fill="#4CC9F0" opacity="0.85" />
          <circle r="3" fill="#4CC9F0" filter="url(#arch-cyan-glow)">
            <animateMotion dur="2.1s" repeatCount="indefinite" begin="1.1s">
              <mpath href="#flow-3-4" />
            </animateMotion>
          </circle>

          {/* Parallel Connector: OpenAI / RAG / LangChain -> Java / Spring Boot */}
          <use
            href="#flow-ai-backend"
            stroke={
              isNodeHighlighted(aiNode) || isNodeHighlighted(mainNodes[2])
                ? '#4CC9F0'
                : 'rgba(76, 201, 240, 0.45)'
            }
            strokeWidth="1.35"
            strokeDasharray="4 3"
            className="animate-dash-flow"
          />
          <polygon points="635,100 631,107 639,107" fill="#4CC9F0" opacity="0.9" />
          <circle r="3.2" fill="#4CC9F0" filter="url(#arch-cyan-glow)">
            <animateMotion dur="1.75s" repeatCount="indefinite" begin="0.2s">
              <mpath href="#flow-ai-backend" />
            </animateMotion>
          </circle>

          {/* Subtle Architectural Context Line: REST/OCC -> OpenAI Pipeline */}
          <use
            href="#flow-api-ai"
            stroke={
              isNodeHighlighted(aiNode) || isNodeHighlighted(mainNodes[1])
                ? 'rgba(76, 201, 240, 0.55)'
                : 'rgba(255, 255, 255, 0.08)'
            }
            strokeWidth="1"
            strokeDasharray="3 5"
          />
          <circle r="2.2" fill="#4CC9F0" opacity="0.8" filter="url(#arch-cyan-glow)">
            <animateMotion dur="3.4s" repeatCount="indefinite" begin="0.6s">
              <mpath href="#flow-api-ai" />
            </animateMotion>
          </circle>

          {/* Label along vertical AI feed */}
          <text
            x="648"
            y="135"
            fill="#4CC9F0"
            fontSize="9.5"
            fontFamily="JetBrains Mono, monospace"
            opacity="0.82"
          >
            Intelligence Feed
          </text>

          {/* TOP ROW: 4 CORE PIPELINE NODES */}
          {mainNodes.map((node, idx) => {
            const xPositions = [16, 276, 536, 796];
            const x = xPositions[idx];
            const highlighted = isNodeHighlighted(node);
            const dimmed = hasActiveFilter && !highlighted;
            const accentHex = node.accent === 'amber' ? '#E5A93C' : '#4CC9F0';

            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-label={`${node.title} — ${node.role}`}
                onMouseEnter={() => onHoverNode(node.id)}
                onMouseLeave={() => onHoverNode(null)}
                onFocus={() => onHoverNode(node.id)}
                onBlur={() => onHoverNode(null)}
                onClick={() => onHoverNode(activeNodeId === node.id ? null : node.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onHoverNode(activeNodeId === node.id ? null : node.id);
                  }
                }}
                style={{
                  cursor: 'pointer',
                  opacity: dimmed ? 0.48 : 1,
                  transition: 'opacity 180ms ease',
                }}
              >
                <rect
                  x={x}
                  y="24"
                  width="200"
                  height="76"
                  rx="12"
                  fill={
                    highlighted
                      ? node.accent === 'amber'
                        ? 'rgba(229, 169, 60, 0.1)'
                        : 'rgba(76, 201, 240, 0.1)'
                      : 'rgba(13, 15, 22, 0.92)'
                  }
                  stroke={highlighted ? accentHex : 'rgba(255, 255, 255, 0.1)'}
                  strokeWidth={highlighted ? '1.35' : '1'}
                  style={{ transition: 'all 180ms ease' }}
                />

                {/* Top corner node dot */}
                <circle
                  cx={x + 18}
                  cy="44"
                  r="3"
                  fill={accentHex}
                  filter={
                    highlighted
                      ? node.accent === 'amber'
                        ? 'url(#arch-amber-glow)'
                        : 'url(#arch-cyan-glow)'
                      : undefined
                  }
                />

                {/* Node Role Kicker */}
                <text
                  x={x + 30}
                  y="47"
                  fill="#8E94A0"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.role}
                </text>

                {/* Primary Stack Node Title */}
                <text
                  x={x + 18}
                  y="76"
                  fill="#F4F4F0"
                  fontSize="13.5"
                  fontWeight="600"
                  fontFamily="Inter, sans-serif"
                >
                  {node.title}
                </text>
              </g>
            );
          })}

          {/* PARALLEL ROW: APPLIED AI NODE FEEDING INTO JAVA / SPRING BOOT */}
          {(() => {
            const highlighted = isNodeHighlighted(aiNode);
            const dimmed = hasActiveFilter && !highlighted;
            return (
              <g
                role="button"
                tabIndex={0}
                aria-label={`${aiNode.title} — ${aiNode.role}`}
                onMouseEnter={() => onHoverNode(aiNode.id)}
                onMouseLeave={() => onHoverNode(null)}
                onFocus={() => onHoverNode(aiNode.id)}
                onBlur={() => onHoverNode(null)}
                onClick={() => onHoverNode(activeNodeId === aiNode.id ? null : aiNode.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onHoverNode(activeNodeId === aiNode.id ? null : aiNode.id);
                  }
                }}
                style={{
                  cursor: 'pointer',
                  opacity: dimmed ? 0.48 : 1,
                  transition: 'opacity 180ms ease',
                }}
              >
                <rect
                  x="505"
                  y="162"
                  width="260"
                  height="64"
                  rx="12"
                  fill={
                    highlighted
                      ? 'rgba(76, 201, 240, 0.11)'
                      : 'rgba(13, 17, 24, 0.94)'
                  }
                  stroke={highlighted ? '#4CC9F0' : 'rgba(76, 201, 240, 0.34)'}
                  strokeWidth={highlighted ? '1.35' : '1'}
                  style={{ transition: 'all 180ms ease' }}
                />
                <circle
                  cx="523"
                  cy="182"
                  r="3"
                  fill="#4CC9F0"
                  filter="url(#arch-cyan-glow)"
                />
                <text
                  x="535"
                  y="185"
                  fill="#4CC9F0"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {aiNode.role}
                </text>
                <text
                  x="523"
                  y="209"
                  fill="#F4F4F0"
                  fontSize="13.5"
                  fontWeight="600"
                  fontFamily="Inter, sans-serif"
                >
                  {aiNode.title}
                </text>
              </g>
            );
          })()}
        </svg>
      </div>

      {/* Mobile Responsive Vertical Node-Flow Stack */}
      <div className="flex flex-col gap-2 md:hidden">
        {ARCH_NODES.map((node, idx) => {
          const highlighted = isNodeHighlighted(node);
          const isAmber = node.accent === 'amber';
          return (
            <div key={node.id} className="flex flex-col items-center">
              <button
                type="button"
                onClick={() => onHoverNode(activeNodeId === node.id ? null : node.id)}
                className={`flex min-h-[54px] w-full cursor-pointer items-center justify-between rounded-xl border px-4 py-3 text-left transition-all duration-150 ${
                  highlighted
                    ? isAmber
                      ? 'border-[#E5A93C] bg-[#E5A93C]/10'
                      : 'border-[#4CC9F0] bg-[#4CC9F0]/10'
                    : 'border-white/[0.08] bg-[#0D0F16]/90'
                }`}
              >
                <div>
                  <div
                    className={`font-mono text-[10px] ${
                      isAmber ? 'text-[#E5A93C]' : 'text-[#4CC9F0]'
                    }`}
                  >
                    {node.role}
                  </div>
                  <div className="mt-0.5 text-sm font-semibold text-[#F4F4F0]">
                    {node.title}
                  </div>
                </div>
                <span
                  className={`h-2 w-2 rounded-full ${
                    isAmber ? 'bg-[#E5A93C]' : 'bg-[#4CC9F0]'
                  }`}
                />
              </button>

              {idx < ARCH_NODES.length - 1 && (
                <div
                  aria-hidden="true"
                  className="flex h-5 items-center justify-center"
                >
                  <div
                    className={`h-full w-px ${
                      idx === 3
                        ? 'border-l border-dashed border-[#4CC9F0]/55'
                        : 'bg-gradient-to-b from-[#E5A93C]/60 to-[#4CC9F0]/45'
                    }`}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </SpotlightCard>
  );
}
