import {ArrowRight, Bot, Box, Cpu, Heart, Terminal, Zap} from 'lucide-react';
import {CatalogRepo} from '../types/repo';
import {LiveMiniPreview} from './LiveMiniPreview';

interface HeroSectionProps {
  repos: CatalogRepo[];
  isDemoMode: boolean;
  onExplore: () => void;
  onSeeHowItWorks: () => void;
}

const TOOL_BADGES = [
  {name: 'Claude', icon: Bot},
  {name: 'Cursor', icon: Terminal},
  {name: 'Lovable', icon: Heart},
  {name: 'Bolt', icon: Zap},
  {name: 'Replit', icon: Box},
  {name: 'Codex', icon: Cpu},
];

export function HeroSection({
  repos,
  isDemoMode,
  onExplore,
  onSeeHowItWorks,
}: HeroSectionProps) {
  // Build 4 distinct rows of 6 miniature UI previews for the angled infinite marquee backdrop
  const rowSlices = [
    repos.slice(0, 6),
    repos.slice(12, 18),
    repos.slice(28, 34),
    repos.slice(48, 54),
  ];

  const rowAnimations = [
    'animate-marquee-left',
    'animate-marquee-right',
    'animate-marquee-left-slow',
    'animate-marquee-right-slow',
  ];

  return (
    <section
      id="top"
      className="relative w-full overflow-hidden border-b border-[#24242C] bg-[#0A0A0C]"
    >
      {/* 4-Row Animated Tilted Preview Mosaic Backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden pointer-events-none select-none"
      >
        <div className="absolute -inset-x-36 -inset-y-24 flex flex-col justify-center gap-4 -rotate-6 scale-[1.15] opacity-35">
          {rowSlices.map((row, rowIdx) => (
            <div key={`row-${rowIdx}`} className="flex w-max">
              <div className={`flex gap-4 pr-4 ${rowAnimations[rowIdx]}`}>
                {[...row, ...row].map((repo, idx) => (
                  <div
                    key={`m-${rowIdx}-${repo.id}-${idx}`}
                    className="w-[260px] sm:w-[300px] aspect-[16/10] rounded-xl overflow-hidden border border-white/10 shrink-0 shadow-2xl"
                  >
                    <LiveMiniPreview repo={repo} compactBackdrop />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Heavy obsidian radial + vertical vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(60% 56% at 50% 42%, rgba(10,10,12,0.62) 0%, rgba(10,10,12,0.92) 62%, #0A0A0C 100%), linear-gradient(to bottom, #0A0A0C 0%, transparent 20%, transparent 72%, #0A0A0C 100%)',
          }}
        />
        <div className="absolute inset-0 hero-copper-glow" />
        <div className="absolute inset-0 film-grain" />
      </div>

      {/* Centered Foreground Copy */}
      <div className="relative z-10 max-w-[1060px] mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-20 sm:pt-28 sm:pb-28 text-center flex flex-col items-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#2E2E38] bg-[#16161B]/80 backdrop-blur-md text-[11px] font-medium tracking-[0.06em] uppercase text-[#D4D4D8] mb-7">
          <span>Design library for vibe-coders</span>
          {isDemoMode && (
            <span className="text-[#F59E0B] font-mono">· DEMO</span>
          )}
        </div>

        <h1
          className="font-display font-bold text-[#FAFAFA] leading-[1.04] tracking-[-0.04em] max-w-4xl"
          style={{
            fontSize: 'clamp(2.75rem, 6vw, 4.75rem)',
            textWrap: 'balance',
          }}
        >
          Powerful AI Prompts Library
          <br />
          For Impressive Websites &amp; Apps.
        </h1>

        <p className="mt-6 text-sm sm:text-lg text-[#A1A1AA] max-w-2xl leading-relaxed">
          Pick a crafted design system → Remix the narrative → Paste into your
          AI coding tool.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onExplore}
            className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[#FFFFFF] text-[#0A0A0C] hover:opacity-90 text-sm font-semibold transition-opacity cursor-pointer whitespace-nowrap"
          >
            <span>Explore the design library</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onSeeHowItWorks}
            className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[#18181D] border border-[#2E2E38] text-[#FAFAFA] hover:border-white/30 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>See how it works</span>
            <ArrowRight className="w-4 h-4 opacity-70" />
          </button>
        </div>

        {/* Universal AI Coding Tool Compatibility Strip */}
        <div className="mt-14 space-y-3.5 w-full max-w-2xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#71717A]">
            Works with every AI coding tool
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {TOOL_BADGES.map((tool) => {
              const Icon = tool.icon;
              return (
                <div
                  key={tool.name}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#16161B]/80 border border-[#2E2E38] backdrop-blur-md text-xs font-medium text-[#D4D4D8] whitespace-nowrap"
                >
                  <Icon className="w-3.5 h-3.5 text-[#C26D44] shrink-0" />
                  <span>{tool.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
