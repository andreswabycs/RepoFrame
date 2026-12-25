import {ArrowRight} from 'lucide-react';

interface AtmosphericFooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenAccess: () => void;
}

export function AtmosphericFooter({
  onNavigate,
  onOpenAccess,
}: AtmosphericFooterProps) {
  return (
    <footer className="relative w-full overflow-hidden bg-[#0A0A0C] text-[#FAFAFA] border-t border-[#24242C] pt-20 pb-24 lg:pb-12">
      {/* Subtle 35mm film grain */}
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none absolute inset-0"
      />

      {/* Warm copper radial backlight behind monumental wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 w-[900px] h-[360px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(194,109,68,0.42)_0%,rgba(245,158,11,0.16)_38%,transparent_72%)] blur-[60px]"
      />

      <div className="relative max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 pb-14 border-b border-[#24242C]">
          <div className="max-w-md">
            <p className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-[#C26D44]">
              Ship sharper interfaces
            </p>
            <h2 className="mt-3 font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.04em] leading-tight text-[#FAFAFA]">
              Stop letting AI guess your layout. Start from a live system.
            </h2>
            <button
              type="button"
              onClick={onOpenAccess}
              className="mt-6 inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[#FAFAFA] text-[#0A0A0C] text-sm font-semibold hover:bg-zinc-200 transition-colors cursor-pointer"
            >
              <span>Get full access</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-[#A1A1AA]"
          >
            <button
              type="button"
              onClick={() => onNavigate('library')}
              className="hover:text-[#FAFAFA] transition-colors cursor-pointer"
            >
              Library
            </button>
            <button
              type="button"
              onClick={() => onNavigate('ai-builder')}
              className="hover:text-[#FAFAFA] transition-colors cursor-pointer"
            >
              AI Builder
            </button>
            <button
              type="button"
              onClick={() => onNavigate('mcp')}
              className="hover:text-[#FAFAFA] transition-colors cursor-pointer"
            >
              MCP
            </button>
            <button
              type="button"
              onClick={() => onNavigate('pricing')}
              className="hover:text-[#FAFAFA] transition-colors cursor-pointer"
            >
              Pricing
            </button>
            <button
              type="button"
              onClick={() => onNavigate('faq')}
              className="hover:text-[#FAFAFA] transition-colors cursor-pointer"
            >
              FAQ
            </button>
          </nav>
        </div>

        {/* Monumental copper-backlit wordmark */}
        <div className="pt-10 select-none overflow-hidden">
          <div className="font-display font-extrabold tracking-[-0.055em] leading-[0.86] text-[clamp(3.6rem,15.5vw,13.5rem)] text-transparent bg-clip-text bg-gradient-to-b from-[#FAFAFA] via-[#FAFAFA]/85 to-[#C26D44]/65 text-center">
            RepoFrame.
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#71717A]">
          <span>© {new Date().getFullYear()} RepoFrame. All rights reserved.</span>
          <span>Design systems, AI prompts &amp; MCP tooling for builders.</span>
        </div>
      </div>
    </footer>
  );
}
