import {ArrowRight, Menu, Moon, Sun} from 'lucide-react';

interface TopBarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (sectionId: string) => void;
  onOpenAuth: (mode: 'login' | 'signup') => void;
  onOpenMobileMenu: () => void;
}

export function TopBar({
  isDark,
  onToggleTheme,
  onNavigate,
  onOpenAuth,
  onOpenMobileMenu,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-40 h-14 w-full bg-white/85 dark:bg-[#0A0A0C]/85 backdrop-blur-md border-b border-zinc-200 dark:border-[#24242C] transition-colors">
      <div className="max-w-[1360px] mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Mobile (<1024px): left drawer trigger */}
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg text-zinc-600 dark:text-[#A1A1AA] hover:text-zinc-950 dark:hover:text-[#FAFAFA] hover:bg-zinc-100 dark:hover:bg-[#1A1A20] transition-colors shrink-0 cursor-pointer"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Left (Desktop) / Centered (Mobile): minimal geometric RepoFrame icon + bold wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({top: 0, behavior: 'smooth'});
          }}
          className="inline-flex items-center gap-2 font-display text-[15px] font-bold tracking-tight text-zinc-950 dark:text-[#FAFAFA] whitespace-nowrap shrink-0"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect
              x="1.5"
              y="1.5"
              width="15"
              height="15"
              rx="4"
              fill="currentColor"
            />
            <rect
              x="5"
              y="5"
              width="8"
              height="4"
              rx="1"
              className="fill-white dark:fill-[#0A0A0C]"
            />
            <rect
              x="5"
              y="11"
              width="4"
              height="2.5"
              rx="0.8"
              fill="#C26D44"
            />
          </svg>
          <span>RepoFrame</span>
        </a>

        {/* Mobile right spacer so brand wordmark stays visually centered */}
        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
          className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg text-zinc-600 dark:text-[#A1A1AA] hover:text-zinc-950 dark:hover:text-[#FAFAFA] shrink-0 cursor-pointer"
        >
          {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        {/* Desktop center nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-xs font-medium text-zinc-600 dark:text-[#A1A1AA]"
        >
          <button
            type="button"
            onClick={() => onNavigate('library')}
            className="hover:text-zinc-950 dark:hover:text-[#FAFAFA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Library
          </button>
          <button
            type="button"
            onClick={() => onNavigate('ai-builder')}
            className="inline-flex items-center gap-1.5 hover:text-zinc-950 dark:hover:text-[#FAFAFA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>AI Builder</span>
            <span className="px-1.5 py-0.5 rounded-full text-[10px] font-semibold leading-none bg-[#C26D44]/15 text-[#C26D44] dark:bg-[#F59E0B]/15 dark:text-[#FBBF24]">
              New
            </span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('mcp')}
            className="hover:text-zinc-950 dark:hover:text-[#FAFAFA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            MCP
          </button>
          <button
            type="button"
            onClick={() => onNavigate('pricing')}
            className="hover:text-zinc-950 dark:hover:text-[#FAFAFA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Pricing
          </button>
        </nav>

        {/* Desktop right controls */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-zinc-200 dark:border-[#24242C] bg-zinc-50 dark:bg-[#121216] text-zinc-600 dark:text-[#A1A1AA] hover:text-zinc-950 dark:hover:text-[#FAFAFA] transition-colors cursor-pointer"
          >
            {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>

          <button
            type="button"
            onClick={() => onOpenAuth('login')}
            className="px-3 h-8 text-xs font-medium text-zinc-700 dark:text-[#E4E4E7] hover:text-zinc-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Log in
          </button>

          <button
            type="button"
            onClick={() => onNavigate('pricing')}
            className="inline-flex items-center gap-1.5 h-8 px-4 rounded-full bg-[#0A0A0C] text-[#FAFAFA] dark:bg-[#FFFFFF] dark:text-[#0A0A0C] hover:opacity-90 text-xs font-semibold transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Get full access</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </header>
  );
}
