import { TechArtCanvas } from './components/TechArtCanvas';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { SkillsSection } from './components/SkillsSection';
import { EducationSection } from './components/EducationSection';
import { ContactFooter } from './components/ContactFooter';

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#07080A] text-[#F4F4F0]">
      {/* Layer 1: Subtle 1px Architectural Grid Backdrop */}
      <div
        aria-hidden="true"
        className="architectural-grid pointer-events-none fixed inset-0 z-0 opacity-75"
      />

      {/* Layer 2: Interactive 60fps HTML5 Canvas Floating Tech Art */}
      <TechArtCanvas />

      {/* Layer 3: Ultra-Faint SVG Noise Texture Overlay for Tactile Depth */}
      <svg
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] h-full w-full opacity-[0.028] mix-blend-overlay"
      >
        <filter id="obsidian-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#obsidian-grain)" />
      </svg>

      {/* Layer 4: Foreground Application Architecture */}
      <div className="relative z-10">
        <Navbar />
        <main>
          <HeroSection />
          <ProjectsSection />
          <ExperienceSection />
          <SkillsSection />
          <EducationSection />
        </main>
        <ContactFooter />
      </div>
    </div>
  );
}
