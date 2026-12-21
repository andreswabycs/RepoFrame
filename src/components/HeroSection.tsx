import {ArrowDownRight, Terminal} from 'lucide-react';
import {CATEGORY_TABS} from '../data/catalog';
import {CategoryFilter} from '../types/repo';

interface HeroSectionProps {
  totalCount: number;
  onBrowseCatalog: () => void;
  onOpenBuilder: () => void;
  onSelectCategory: (category: CategoryFilter) => void;
}

export function HeroSection({
  totalCount,
  onBrowseCatalog,
  onOpenBuilder,
  onSelectCategory,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#26262B] pt-16 sm:pt-24 pb-16 sm:pb-24"
    >
      {/* Atmospheric dark collage backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:grid grid-cols-4 gap-4 w-[1380px] max-w-none absolute -top-12 left-1/2 -translate-x-1/2 opacity-[0.16] -rotate-2 scale-105"
      >
        <div className="h-32 rounded-xl border border-white/15 bg-gradient-to-br from-[#F4CE14]/35 to-transparent" />
        <div className="h-32 rounded-xl border border-white/15 bg-gradient-to-br from-[#1D4ED8]/30 to-transparent" />
        <div className="h-32 rounded-xl border border-white/15 bg-gradient-to-br from-[#C26D44]/40 to-transparent" />
        <div className="h-32 rounded-xl border border-white/15 bg-gradient-to-br from-[#10B981]/25 to-transparent" />
        <div className="h-32 rounded-xl border border-white/15 bg-gradient-to-br from-[#F4F100]/20 to-transparent" />
        <div className="h-32 rounded-xl border border-white/15 bg-transparent" />
        <div className="h-32 rounded-xl border border-white/15 bg-transparent" />
        <div className="h-32 rounded-xl border border-white/15 bg-gradient-to-br from-[#8B5CF6]/25 to-transparent" />
      </div>

      {/* Warm copper/terracotta ambient radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hero-glow"
      />

      {/* Obsidian readability scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0A0A0B]/55 via-[#0A0A0B]/70 to-[#0A0A0B]"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6">
        <p className="text-xs font-mono text-[#C26D44] tabular-nums">
          {totalCount} deduplicated repositories · Static Cloudflare Pages stack
        </p>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#F4F4F5] leading-[1.06] [text-wrap:balance]">
          Powerful AI Prompts Library.
          <br />
          For Impressive Builds.
        </h1>

        <p className="text-sm sm:text-base text-[#A1A1AA] max-w-xl mx-auto leading-relaxed">
          Rework curated design systems, motion engines, 3D stacks, and game
          MCPs into narrative-ready prompts for Google AI Studio.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={onBrowseCatalog}
            className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-full bg-[#FFFFFF] text-[#0A0A0B] hover:bg-white/90 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
          >
            <span>Browse Catalog</span>
            <ArrowDownRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onOpenBuilder}
            className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-full bg-[#131316]/90 text-[#F4F4F5] border border-[#26262B] hover:border-white/30 text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
          >
            <Terminal className="w-4 h-4 text-[#C26D44]" />
            <span>Open Prompt Builder</span>
          </button>
        </div>

        {/* Live Category Filter Pills */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto no-scrollbar pt-6">
          {CATEGORY_TABS.filter((c) => c !== 'All').map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => onSelectCategory(cat)}
              className="px-3.5 py-1.5 rounded-full bg-[#131316]/90 border border-[#26262B] hover:border-white/25 text-xs text-[#A1A1AA] hover:text-[#F4F4F5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
