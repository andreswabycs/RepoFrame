import {ArrowRight, ArrowUpRight, Check, Play} from 'lucide-react';
import {FormEvent, useState} from 'react';
import {AI_TOOL_LINKS, VIVID_SHOWCASE_ITEMS} from '../data/showcaseCards';
import {ShowcaseItem} from '../types/repo';
import {sanitizeUserInput} from '../utils/sanitize';
import {VividCardArt} from './VividCardArt';

interface HeroSectionProps {
  businessIdea: string;
  onBusinessIdeaChange: (next: string) => void;
  onGenerateBusiness: (idea: string) => void;
  onScrollToPricing: () => void;
  onCopyStarterForTool: (toolLabel: string, href?: string) => void;
  onInspectFeatured?: (item: ShowcaseItem) => void;
}

export function HeroSection({
  businessIdea,
  onBusinessIdeaChange,
  onGenerateBusiness,
  onScrollToPricing,
  onCopyStarterForTool,
  onInspectFeatured,
}: HeroSectionProps) {
  const [copiedToolId, setCopiedToolId] = useState<string | null>(null);
  const [featuredIndex, setFeaturedIndex] = useState(0);

  const featuredReels = [
    VIVID_SHOWCASE_ITEMS.find((i) => i.id === 'warm-lamp') ?? VIVID_SHOWCASE_ITEMS[0],
    VIVID_SHOWCASE_ITEMS.find((i) => i.id === 'web3d-shader-stage') ?? VIVID_SHOWCASE_ITEMS[1],
    VIVID_SHOWCASE_ITEMS.find((i) => i.id === 'padlock-shop') ?? VIVID_SHOWCASE_ITEMS[2],
  ];
  const activeReel = featuredReels[featuredIndex % featuredReels.length];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = sanitizeUserInput(businessIdea, 220).trim();
    onGenerateBusiness(cleaned || 'A modern design-led product studio');
  };

  const handleToolClick = (toolId: string, label: string, href?: string) => {
    onCopyStarterForTool(label, href);
    setCopiedToolId(toolId);
    setTimeout(() => {
      setCopiedToolId((curr) => (curr === toolId ? null : curr));
    }, 1800);
  };

  return (
    <section
      id="top"
      className="relative w-full py-16 sm:py-20 lg:py-24 overflow-hidden bg-[#0A0A0C] text-[#FAFAFA] border-b border-[#24242C]"
    >
      {/* Atmospheric obsidian lighting & film grain */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none select-none">
        <div className="absolute inset-0 hero-copper-glow" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 52% 60% at 76% 48%, rgba(194,109,68,0.16) 0%, rgba(245,158,11,0.05) 40%, transparent 72%)',
          }}
        />
        <div className="absolute inset-0 film-grain" />
      </div>

      {/* Split Editorial Hero Container */}
      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: Editorial Copy + Inline Business Input + AI Tool Strip */}
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#24242C] bg-[#121216] text-[11px] font-mono uppercase tracking-[0.14em] text-[#D4D4D8]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C26D44]" />
            <span>Cinema-Grade Design Library</span>
          </div>

          <h1
            className="font-display font-extrabold tracking-[-0.04em] leading-[1.03] text-[#FAFAFA]"
            style={{
              fontSize: 'clamp(2.4rem, 4.6vw, 4.1rem)',
              textWrap: 'balance',
            }}
          >
            Real Visual Systems.
            <br />
            Ready for Your AI Tool.
          </h1>

          <p className="text-sm sm:text-[15px] text-[#A1A1AA] max-w-lg leading-relaxed">
            Stop asking AI to invent a design from scratch. Pick a proven, camera-lit system, tell us what your business does, and paste the upgraded prompt straight into your workflow.
          </p>

          {/* Inline AI Business-to-Template Input Bar */}
          <div className="pt-1 space-y-2.5 max-w-xl">
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-1.5 rounded-2xl sm:rounded-full bg-[#121216] border border-[#2C2C36] shadow-2xl shadow-black/60 focus-within:border-[#C26D44] transition-colors"
            >
              <input
                type="text"
                value={businessIdea}
                onChange={(e) =>
                  onBusinessIdeaChange(sanitizeUserInput(e.target.value, 220))
                }
                placeholder="Tell us what your business does..."
                aria-label="Tell us what your business does"
                className="flex-1 h-10 px-4 bg-transparent text-sm text-[#FAFAFA] placeholder:text-[#71717A] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 h-10 px-5 rounded-full bg-[#FAFAFA] text-[#0A0A0C] text-xs font-semibold hover:bg-zinc-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Generate</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>

            <p className="text-xs text-[#A1A1AA]">
              Our AI puts your business into a template. Needs a{' '}
              <button
                type="button"
                onClick={onScrollToPricing}
                className="text-[#FAFAFA] underline underline-offset-4 decoration-white/35 hover:decoration-[#F59E0B] transition-colors cursor-pointer"
              >
                Builder plan
              </button>
              , from $15 per month.
            </p>
          </div>

          {/* Copy-Into-Your-AI-Tool Strip */}
          <div className="pt-4 space-y-2.5">
            <div className="font-mono text-[10px] font-medium tracking-[0.16em] uppercase text-[#71717A]">
              Copy the prompt into the AI tool you use
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {AI_TOOL_LINKS.map((tool) => {
                const isCopied = copiedToolId === tool.id;
                return (
                  <button
                    key={tool.id}
                    type="button"
                    onClick={() => handleToolClick(tool.id, tool.label, tool.href)}
                    className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full bg-[#121216] border border-[#24242C] text-xs font-medium text-[#E4E4E7] hover:text-white hover:border-[#3F3F4C] hover:bg-[#1A1A22] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {isCopied ? (
                      <Check className="w-3 h-3 text-[#10B981]" />
                    ) : tool.href ? (
                      <ArrowUpRight className="w-3 h-3 text-[#71717A]" />
                    ) : null}
                    <span>{isCopied ? 'Copied' : tool.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Live Textured Cinema Showcase Frame */}
        <div className="lg:col-span-6">
          <div className="relative rounded-2xl border border-[#24242C] bg-[#121216] p-3 shadow-[0_30px_90px_rgba(0,0,0,0.65)]">
            {/* Subtle top frame bar */}
            <div className="flex items-center justify-between gap-3 px-1.5 pb-2.5">
              <div className="flex items-center gap-2 min-w-0">
                <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-[#1A1A22] border border-[#2B2B36] font-mono text-[10px] font-semibold uppercase tracking-wider text-[#F59E0B]">
                  {activeReel.category}
                </span>
                <span className="text-xs font-medium text-[#D4D4D8] truncate">
                  {activeReel.title}
                </span>
              </div>
              <span className="font-mono text-[10px] text-[#71717A] tabular-nums shrink-0">
                0{featuredIndex + 1} / 0{featuredReels.length}
              </span>
            </div>

            {/* Live framed stage */}
            <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-[#24242C] bg-[#0A0A0C] group">
              <VividCardArt item={activeReel} />
              <div aria-hidden="true" className="film-grain pointer-events-none absolute inset-0" />

              {/* Quiet corner camera frame brackets */}
              <span aria-hidden="true" className="pointer-events-none absolute top-2.5 left-2.5 w-3.5 h-3.5 border-t border-l border-white/45" />
              <span aria-hidden="true" className="pointer-events-none absolute top-2.5 right-2.5 w-3.5 h-3.5 border-t border-r border-white/45" />
              <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 left-2.5 w-3.5 h-3.5 border-b border-l border-white/45" />
              <span aria-hidden="true" className="pointer-events-none absolute bottom-2.5 right-2.5 w-3.5 h-3.5 border-b border-r border-white/45" />

              {onInspectFeatured && (
                <button
                  type="button"
                  onClick={() => onInspectFeatured(activeReel)}
                  aria-label={`Inspect ${activeReel.title}`}
                  className="absolute inset-0 z-10 cursor-pointer flex items-end justify-end p-3.5 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity"
                >
                  <span className="inline-flex items-center gap-1.5 h-8 px-3.5 rounded-full bg-[#FAFAFA] text-[#0A0A0C] text-[11px] font-semibold shadow-lg">
                    <Play className="w-3 h-3 fill-current" />
                    <span>Open Inspector</span>
                  </span>
                </button>
              )}
            </div>

            {/* Frame switcher rail */}
            <div className="pt-2.5 grid grid-cols-3 gap-2">
              {featuredReels.map((reel, idx) => {
                const active = idx === featuredIndex;
                return (
                  <button
                    key={reel.id}
                    type="button"
                    onClick={() => setFeaturedIndex(idx)}
                    aria-pressed={active}
                    className={`px-2.5 py-2 rounded-lg border text-left transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1A1A22] border-[#C26D44] text-[#FAFAFA]'
                        : 'bg-[#0E0E12] border-[#24242C] text-[#A1A1AA] hover:border-[#3A3A46] hover:text-[#FAFAFA]'
                    }`}
                  >
                    <div className="font-mono text-[9px] uppercase tracking-wider text-[#71717A] truncate">
                      {reel.category}
                    </div>
                    <div className="text-[11px] font-semibold truncate mt-0.5">
                      {reel.title}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
