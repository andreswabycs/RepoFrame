import {ArrowDownRight, Check, Copy} from 'lucide-react';
import {CATEGORY_TABS} from '../data/catalog';
import {CategoryFilter} from '../types/repo';

interface HeroSectionProps {
  totalCount: number;
  copiedSystemPrompt: boolean;
  onBrowseTemplates: () => void;
  onCopySystemPrompt: () => void;
  onSelectCategoryPill: (category: CategoryFilter) => void;
}

export function HeroSection({
  totalCount,
  copiedSystemPrompt,
  onBrowseTemplates,
  onCopySystemPrompt,
  onSelectCategoryPill,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/[0.08] pt-16 sm:pt-24 pb-16 sm:pb-24"
    >
      {/* Subtle warm ambient copper/amber radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hero-glow"
      />

      {/* Subtle architectural perspective strips echoing the gallery collage aesthetic */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:grid grid-cols-3 gap-5 w-[1320px] max-w-none absolute -top-10 left-1/2 -translate-x-1/2 opacity-[0.14] -rotate-2 scale-105"
      >
        <div className="h-36 rounded-xl border border-white/15 bg-gradient-to-br from-[#F4CE14]/30 to-transparent" />
        <div className="h-36 rounded-xl border border-white/15 bg-gradient-to-br from-[#1D4ED8]/30 to-transparent" />
        <div className="h-36 rounded-xl border border-white/15 bg-gradient-to-br from-[#EA580C]/35 to-transparent" />
        <div className="h-36 rounded-xl border border-white/15 bg-gradient-to-br from-[#10B981]/25 to-transparent" />
        <div className="h-36 rounded-xl border border-white/15 bg-transparent" />
        <div className="h-36 rounded-xl border border-white/15 bg-gradient-to-br from-[#D97706]/30 to-transparent" />
      </div>

      {/* Vignette Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#08080A]/65 via-[#08080A]/70 to-[#08080A]"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6">
        <p className="text-xs font-mono tracking-wide text-[#F59E0B] tabular-nums">
          {totalCount} curated repositories · Zero-cost static library
        </p>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#FAFAFA] leading-[1.08] [text-wrap:balance]">
          Visual Repository &amp; AI Prompt Studio
        </h1>

        <p className="text-sm sm:text-base text-[#A1A1AA] max-w-2xl mx-auto leading-relaxed">
          Every design system, UI skill, game toolkit, 3D engine, and MCP in
          RepoFrame is a reworkable template. Map your product narrative once,
          copy a grounded prompt, and build in Google AI Studio.
        </p>

        {/* Primary & Secondary CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={onBrowseTemplates}
            className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-full bg-[#FFFFFF] text-[#08080A] hover:bg-white/90 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706]"
          >
            <span>Browse Templates</span>
            <ArrowDownRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onCopySystemPrompt}
            className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-full bg-[#111114]/90 text-[#FAFAFA] border border-white/15 hover:border-white/30 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706]"
          >
            {copiedSystemPrompt ? (
              <>
                <Check className="w-4 h-4 text-[#F59E0B]" />
                <span>System Prompt Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-[#A1A1AA]" />
                <span>Copy System Prompt</span>
              </>
            )}
          </button>
        </div>

        {/* Subtle Horizontal Category Pills Underneath */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto no-scrollbar pt-6">
          {CATEGORY_TABS.filter((c) => c !== 'All').map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => onSelectCategoryPill(cat)}
              className="px-3 py-1.5 rounded-full bg-[#111114]/80 border border-white/10 hover:border-white/25 text-xs text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
