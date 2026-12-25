import {ArrowRight, ArrowUpRight, Check} from 'lucide-react';
import {FormEvent, useState} from 'react';
import {AI_TOOL_LINKS, VIVID_SHOWCASE_ITEMS} from '../data/showcaseCards';
import {sanitizeUserInput} from '../utils/sanitize';
import {VividCardArt} from './VividCardArt';

interface HeroSectionProps {
  businessIdea: string;
  onBusinessIdeaChange: (next: string) => void;
  onGenerateBusiness: (idea: string) => void;
  onScrollToPricing: () => void;
  onCopyStarterForTool: (toolLabel: string, href?: string) => void;
}

export function HeroSection({
  businessIdea,
  onBusinessIdeaChange,
  onGenerateBusiness,
  onScrollToPricing,
  onCopyStarterForTool,
}: HeroSectionProps) {
  const [copiedToolId, setCopiedToolId] = useState<string | null>(null);

  const rowA = VIVID_SHOWCASE_ITEMS.slice(0, 6);
  const rowB = VIVID_SHOWCASE_ITEMS.slice(6, 12);
  const rowC = [...VIVID_SHOWCASE_ITEMS.slice(3, 9)];
  const rowD = [...VIVID_SHOWCASE_ITEMS.slice(9, 12), ...VIVID_SHOWCASE_ITEMS.slice(0, 3)];

  const rows = [
    {items: [...rowA, ...rowA], anim: 'animate-marquee-left', key: 'r1'},
    {items: [...rowB, ...rowB], anim: 'animate-marquee-right', key: 'r2'},
    {items: [...rowC, ...rowC], anim: 'animate-marquee-left-slow', key: 'r3'},
    {items: [...rowD, ...rowD], anim: 'animate-marquee-right-slow', key: 'r4'},
  ];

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
      className="relative w-full min-h-[90vh] py-24 flex flex-col items-center justify-center overflow-hidden bg-[#0A0A0C] text-[#FAFAFA] border-b border-zinc-200 dark:border-[#24242C]"
    >
      {/* 1. Animated Tilted 4-Row Vivid Mosaic Backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 overflow-hidden pointer-events-none select-none"
      >
        <div
          className="absolute inset-[-18%] flex flex-col justify-center gap-4 opacity-50"
          style={{transform: 'rotate(-6deg) scale(1.14)'}}
        >
          {rows.map((row) => (
            <div key={row.key} className={`flex w-max gap-4 ${row.anim}`}>
              {row.items.map((item, idx) => (
                <div
                  key={`${row.key}-${item.id}-${idx}`}
                  className="w-[270px] sm:w-[320px] aspect-[16/10] rounded-2xl overflow-hidden border border-white/10 shadow-2xl shrink-0"
                >
                  <VividCardArt item={item} />
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Heavy obsidian radial + vertical scrim so foreground remains 100% crisp */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 62% at 50% 48%, rgba(10,10,12,0.88) 0%, rgba(10,10,12,0.74) 48%, rgba(10,10,12,0.92) 100%)',
          }}
        />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#0A0A0C] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0A0A0C] via-[#0A0A0C]/80 to-transparent" />
        <div className="absolute inset-0 hero-copper-glow" />
        <div className="absolute inset-0 film-grain" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6">
        {/* 2. Eyebrow Pill */}
        <div className="inline-flex items-center px-3.5 py-1.5 rounded-full border border-white/15 bg-[#121216]/80 backdrop-blur-md text-[11px] font-medium tracking-[0.14em] uppercase text-[#E4E4E7]">
          Design Library for Vibe-Coders
        </div>

        {/* 3. Display Headline */}
        <h1
          className="font-display font-extrabold tracking-[-0.04em] leading-[1.03] text-[#FAFAFA]"
          style={{
            fontSize: 'clamp(2.75rem, 6vw, 4.75rem)',
            textWrap: 'balance',
          }}
        >
          Powerful AI Prompts Library
          <br />
          For Impressive Websites &amp; Apps.
        </h1>

        <p className="text-sm sm:text-base text-[#A1A1AA] max-w-xl mx-auto leading-relaxed">
          Don&apos;t ask AI to invent a design from scratch. Pick a live, animated
          system, tell us what your business does, and paste the ready-to-build
          prompt into your favorite AI tool.
        </p>

        {/* 4. Inline AI Business-to-Template Input Bar */}
        <div className="pt-2 max-w-2xl mx-auto w-full space-y-3">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-2 rounded-3xl sm:rounded-full bg-[#121216]/85 backdrop-blur-xl border border-white/18 shadow-2xl shadow-black/50 focus-within:border-[#C26D44]/80 transition-colors"
          >
            <input
              type="text"
              value={businessIdea}
              onChange={(e) =>
                onBusinessIdeaChange(sanitizeUserInput(e.target.value, 220))
              }
              placeholder="Tell us what your business does..."
              aria-label="Tell us what your business does"
              className="flex-1 h-11 px-4 bg-transparent text-sm text-[#FAFAFA] placeholder:text-[#71717A] focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 h-11 px-6 rounded-full bg-[#FFFFFF] text-[#0A0A0C] text-xs font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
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

        {/* 5. Copy-Into-Your-AI-Tool Strip */}
        <div className="pt-7 space-y-3">
          <div className="text-[10px] font-medium tracking-[0.16em] uppercase text-[#71717A]">
            Copy the prompt into the AI tool you use
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {AI_TOOL_LINKS.map((tool) => {
              const isCopied = copiedToolId === tool.id;
              return (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => handleToolClick(tool.id, tool.label, tool.href)}
                  className="inline-flex items-center gap-1.5 h-8 px-3.5 rounded-full bg-[#121216]/90 border border-white/12 text-xs font-medium text-[#E4E4E7] hover:text-white hover:border-white/30 hover:bg-[#1A1A20] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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
    </section>
  );
}
