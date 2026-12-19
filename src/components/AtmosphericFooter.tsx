import {CategoryFilter} from '../types/repo';

interface AtmosphericFooterProps {
  onBrowseTemplates: () => void;
  onOpenBuilder: () => void;
  onSelectCategory: (category: CategoryFilter) => void;
}

export function AtmosphericFooter({
  onBrowseTemplates,
  onOpenBuilder,
  onSelectCategory,
}: AtmosphericFooterProps) {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] pt-16">
      {/* High-Contrast Bottom CTA Card */}
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-2xl border border-white/10 bg-[#111114] overflow-hidden px-6 sm:px-10 py-14 sm:py-16 text-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 horizon-glow"
          />
          <div className="relative z-10 max-w-xl mx-auto space-y-5">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#FAFAFA] [text-wrap:balance]">
              Your next build starts with a better prompt.
            </h2>
            <p className="text-sm text-[#A1A1AA]">
              Pick any curated repository, weave in your product narrative, and
              ship cleanly on Cloudflare Pages.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={onBrowseTemplates}
                className="inline-flex items-center justify-center h-10 px-5 rounded-full bg-[#FFFFFF] text-[#08080A] hover:bg-white/90 text-xs font-semibold transition-colors cursor-pointer"
              >
                Explore templates
              </button>
              <button
                type="button"
                onClick={onOpenBuilder}
                className="inline-flex items-center justify-center h-10 px-5 rounded-full bg-[#08080A]/70 text-[#FAFAFA] border border-white/15 hover:border-white/30 text-xs font-medium transition-colors cursor-pointer"
              >
                Open prompt builder
              </button>
            </div>
          </div>
        </div>

        {/* Multi-column footer links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-14 text-xs">
          <div className="col-span-2 md:col-span-1 space-y-2.5">
            <div className="text-sm font-semibold text-[#FAFAFA]">RepoFrame</div>
            <p className="text-[#A1A1AA] leading-relaxed max-w-xs">
              GitHub-hosted visual repository and narrative-aware prompt studio
              built for Google AI Studio and Cloudflare Pages.
            </p>
          </div>

          <div className="space-y-2.5">
            <div className="font-semibold text-[#FAFAFA]">Categories</div>
            <ul className="space-y-2 text-[#A1A1AA]">
              {(['Design Systems', 'UI Skills', 'Components'] as CategoryFilter[]).map((cat) => (
                <li key={cat}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(cat)}
                    className="hover:text-[#FAFAFA] transition-colors cursor-pointer"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5">
            <div className="font-semibold text-[#FAFAFA]">Game &amp; 3D</div>
            <ul className="space-y-2 text-[#A1A1AA]">
              {(['Game Dev', '3D & Motion', 'Engines & MCPs'] as CategoryFilter[]).map((cat) => (
                <li key={cat}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(cat)}
                    className="hover:text-[#FAFAFA] transition-colors cursor-pointer"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5">
            <div className="font-semibold text-[#FAFAFA]">Sources</div>
            <ul className="space-y-2 text-[#A1A1AA]">
              <li>
                <a
                  href="https://github.com/VoltAgent/awesome-design-md"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FAFAFA] transition-colors"
                >
                  awesome-design-md
                </a>
              </li>
              <li>
                <a
                  href="https://ui.shadcn.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FAFAFA] transition-colors"
                >
                  shadcn/ui
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/mrdoob/three.js"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FAFAFA] transition-colors"
                >
                  three.js
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Brand Display Horizon Band */}
        <div className="relative rounded-2xl border border-white/[0.08] bg-[#0C0A09] overflow-hidden h-36 sm:h-48 flex items-end justify-between px-6 sm:px-10 pb-4 mb-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 horizon-glow"
          />
          <span
            aria-hidden="true"
            className="relative z-10 text-5xl sm:text-7xl lg:text-8xl font-semibold tracking-tighter text-[#FAFAFA]/20 leading-none select-none"
          >
            repoframe.
          </span>
          <span className="relative z-10 text-[11px] font-mono text-[#A1A1AA]/80 hidden sm:inline">
            repoframe.dev
          </span>
        </div>

        <div className="pb-20 md:pb-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#71717A]">
          <span>Static-first · Zero trackers · No external API keys</span>
          <span>Ready for GitHub → Cloudflare Pages</span>
        </div>
      </div>
    </footer>
  );
}
