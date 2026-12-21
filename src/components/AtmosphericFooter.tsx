import {CategoryFilter} from '../types/repo';

interface AtmosphericFooterProps {
  onBrowseCatalog: () => void;
  onOpenBuilder: () => void;
  onSelectCategory: (category: CategoryFilter) => void;
}

export function AtmosphericFooter({
  onBrowseCatalog,
  onOpenBuilder,
  onSelectCategory,
}: AtmosphericFooterProps) {
  return (
    <footer className="relative overflow-hidden border-t border-[#26262B] pt-16">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Final CTA Card */}
        <div className="relative rounded-2xl border border-[#26262B] bg-[#131316] overflow-hidden px-6 sm:px-10 py-14 sm:py-16 text-center">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 copper-glow"
          />
          <div className="relative z-10 max-w-xl mx-auto space-y-5">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F4F4F5] [text-wrap:balance]">
              Your next build starts with a better prompt.
            </h2>
            <p className="text-sm text-[#A1A1AA]">
              Pick a repository, inject your product narrative, and deploy
              straight to Cloudflare Pages.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={onBrowseCatalog}
                className="inline-flex items-center justify-center h-10 px-5 rounded-full bg-[#FFFFFF] text-[#0A0A0B] hover:bg-white/90 text-xs font-semibold transition-colors cursor-pointer"
              >
                Browse Catalog
              </button>
              <button
                type="button"
                onClick={onOpenBuilder}
                className="inline-flex items-center justify-center h-10 px-5 rounded-full bg-[#0A0A0B]/70 text-[#F4F4F5] border border-[#26262B] hover:border-white/30 text-xs font-medium transition-colors cursor-pointer"
              >
                Open Prompt Builder
              </button>
            </div>
          </div>
        </div>

        {/* Structured Link Footer */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-14 text-xs">
          <div className="col-span-2 md:col-span-1 space-y-2.5">
            <div className="text-sm font-semibold text-[#F4F4F5]">RepoFrame</div>
            <p className="text-[#A1A1AA] leading-relaxed max-w-xs">
              Free-tier, GitHub-hosted visual repository and narrative prompt
              studio built for Google AI Studio.
            </p>
          </div>

          <div className="space-y-2.5">
            <div className="font-semibold text-[#F4F4F5]">Catalog</div>
            <ul className="space-y-2 text-[#A1A1AA]">
              {(['Design & UI', 'Animation', 'Web 3D'] as CategoryFilter[]).map(
                (cat) => (
                  <li key={cat}>
                    <button
                      type="button"
                      onClick={() => onSelectCategory(cat)}
                      className="hover:text-[#F4F4F5] transition-colors cursor-pointer"
                    >
                      {cat}
                    </button>
                  </li>
                ),
              )}
            </ul>
          </div>

          <div className="space-y-2.5">
            <div className="font-semibold text-[#F4F4F5]">Ecosystem</div>
            <ul className="space-y-2 text-[#A1A1AA]">
              {(['Game Dev', 'Galleries'] as CategoryFilter[]).map((cat) => (
                <li key={cat}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(cat)}
                    className="hover:text-[#F4F4F5] transition-colors cursor-pointer"
                  >
                    {cat}
                  </button>
                </li>
              ))}
              <li>
                <a
                  href="#stacks"
                  className="hover:text-[#F4F4F5] transition-colors"
                >
                  Stack Templates
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <div className="font-semibold text-[#F4F4F5]">Key Sources</div>
            <ul className="space-y-2 text-[#A1A1AA]">
              <li>
                <a
                  href="https://github.com/VoltAgent/awesome-design-md"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F4F4F5] transition-colors"
                >
                  awesome-design-md
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/mrdoob/three.js"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F4F4F5] transition-colors"
                >
                  three.js
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/godotengine/godot"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F4F4F5] transition-colors"
                >
                  godotengine/godot
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Monumental Atmospheric Wordmark */}
        <div className="relative rounded-2xl border border-[#26262B] bg-[#0D0A09] overflow-hidden h-40 sm:h-52 flex items-end justify-between px-6 sm:px-10 pb-5 mb-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 copper-glow"
          />
          <span
            aria-hidden="true"
            className="relative z-10 text-5xl sm:text-7xl lg:text-[7rem] font-semibold tracking-tighter text-[#F4F4F5]/20 leading-none select-none"
          >
            RepoFrame.
          </span>
          <span className="relative z-10 text-xs font-mono text-[#A1A1AA]/80 hidden sm:inline">
            repoframe.dev
          </span>
        </div>

        <div className="pb-20 md:pb-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#71717A]">
          <span>Zero paid APIs · No external fonts · No trackers</span>
          <span>GitHub → Cloudflare Pages</span>
        </div>
      </div>
    </footer>
  );
}
