import {ArrowRight} from 'lucide-react';
import {CATEGORY_TABS} from '../data/catalog';
import {CategoryFilter} from '../types/repo';

interface AtmosphericFooterProps {
  totalCount: number;
  onExplore: () => void;
  onOpenRemixer: () => void;
  onSelectCategory: (cat: CategoryFilter) => void;
}

export function AtmosphericFooter({
  totalCount,
  onExplore,
  onOpenRemixer,
  onSelectCategory,
}: AtmosphericFooterProps) {
  return (
    <footer className="relative w-full overflow-hidden border-t border-[#24242C] bg-[#0A0A0C] pb-16 md:pb-0">
      <div
        aria-hidden="true"
        className="absolute inset-0 footer-copper-glow pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 film-grain pointer-events-none"
      />

      <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        {/* Warm Copper-Backlit Final CTA Card */}
        <div className="relative rounded-3xl border border-[#24242C] bg-[#121216] overflow-hidden p-8 sm:p-14 text-center mb-16">
          <div
            aria-hidden="true"
            className="absolute inset-0 cta-copper-glow pointer-events-none"
          />
          <div className="relative z-10 max-w-xl mx-auto space-y-5">
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.035em] text-[#FAFAFA]"
              style={{textWrap: 'balance'}}
            >
              Your next build starts with a better prompt.
            </h2>
            <p className="text-sm text-[#A1A1AA]">
              Explore {totalCount} curated design systems, remix the narrative,
              and paste straight into Claude, Cursor, Lovable, Bolt, Replit, or
              Codex.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={onExplore}
                className="inline-flex items-center gap-2 h-10 px-6 rounded-full bg-[#FFFFFF] text-[#0A0A0C] text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer"
              >
                <span>Browse Library</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={onOpenRemixer}
                className="inline-flex items-center gap-2 h-10 px-6 rounded-full bg-[#18181D] border border-[#2E2E38] text-[#FAFAFA] text-xs font-medium hover:border-white/30 transition-colors cursor-pointer"
              >
                <span>Open Remixer</span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-[#24242C]">
          <div className="md:col-span-6 space-y-2.5">
            <div className="font-display text-sm font-bold text-[#FAFAFA]">
              Gridcraft{' '}
              <span className="font-mono text-xs font-normal text-[#71717A]">
                gridcraft.dev
              </span>
            </div>
            <p className="text-xs text-[#A1A1AA] max-w-md leading-relaxed">
              Static GitHub-backed design vault deployed on Cloudflare Pages.
              Edit <code className="font-mono">src/data/catalog.ts</code>{' '}
              directly in GitHub to add new repositories.
            </p>
            <p className="text-[11px] text-[#71717A] max-w-md leading-relaxed">
              Public showcase and demo routes (<code className="font-mono">/?mode=demo</code>)
              remain cleanly isolated from any future authenticated workspace.
              Favorites and custom narratives live locally in browser
              localStorage.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2">
            <h3 className="text-xs font-semibold text-[#FAFAFA]">Categories</h3>
            <ul className="space-y-1.5 text-xs">
              {CATEGORY_TABS.slice(1).map((cat) => (
                <li key={cat}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(cat)}
                    className="text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors cursor-pointer"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-2">
            <h3 className="text-xs font-semibold text-[#FAFAFA]">Resources</h3>
            <ul className="space-y-1.5 text-xs">
              <li>
                <button
                  type="button"
                  onClick={onOpenRemixer}
                  className="text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors cursor-pointer"
                >
                  Narrative Remixer
                </button>
              </li>
              <li>
                <a
                  href="#stacks"
                  className="text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors"
                >
                  Stack Templates
                </a>
              </li>
              <li>
                <a
                  href="?mode=demo"
                  className="text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors"
                >
                  Public Demo Route
                </a>
              </li>
              <li>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors"
                >
                  GitHub Registry
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Monumental Atmospheric Wordmark */}
        <div className="pt-10 pb-6 text-center select-none overflow-hidden">
          <div
            className="font-display font-extrabold tracking-[-0.055em] leading-[0.88] text-transparent bg-clip-text"
            style={{
              fontSize: 'clamp(3.75rem, 15vw, 12.5rem)',
              backgroundImage:
                'linear-gradient(180deg, rgba(250,250,250,0.92) 0%, rgba(194,109,68,0.58) 72%, rgba(194,109,68,0.08) 100%)',
            }}
          >
            Gridcraft.
          </div>
        </div>
      </div>
    </footer>
  );
}
