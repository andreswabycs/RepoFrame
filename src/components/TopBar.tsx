import {
  Github,
  Menu,
  Monitor,
  Search,
  Smartphone,
  Tablet,
} from 'lucide-react';
import {ViewportSize} from '../types/repo';

interface TopBarProps {
  viewport: ViewportSize;
  onViewportChange: (next: ViewportSize) => void;
  onOpenSearch: () => void;
  onOpenDrawer: () => void;
}

export function TopBar({
  viewport,
  onViewportChange,
  onOpenSearch,
  onOpenDrawer,
}: TopBarProps) {
  const viewportOptions: {
    id: ViewportSize;
    label: string;
    Icon: typeof Monitor;
  }[] = [
    {id: 'desktop', label: 'Desktop viewport', Icon: Monitor},
    {id: 'tablet', label: 'Tablet viewport', Icon: Tablet},
    {id: 'mobile', label: 'Mobile viewport', Icon: Smartphone},
  ];

  return (
    <header className="h-12 shrink-0 bg-[#111113] border-b border-[#27272A] px-3 lg:px-4 flex items-center justify-between gap-4 select-none">
      {/* Left: Drawer trigger (mobile/tablet) + Brand mark */}
      <div className="flex items-center gap-2.5 min-w-0 shrink-0">
        <button
          type="button"
          onClick={onOpenDrawer}
          aria-label="Open repository catalog"
          className="lg:hidden inline-flex items-center justify-center w-8 h-8 rounded-md text-[#A1A1AA] hover:text-[#FAFAFA] hover:bg-[#18181B] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
        >
          <Menu className="w-4 h-4" />
        </button>

        <a
          href="#top"
          onClick={(e) => e.preventDefault()}
          className="inline-flex items-center gap-2 text-[#FAFAFA] font-semibold tracking-tight text-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] rounded"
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
              rx="3"
              stroke="#27272A"
              strokeWidth="1.5"
              fill="#18181B"
            />
            <rect x="4" y="4" width="4" height="10" rx="1" fill="#FAFAFA" />
            <rect x="9.5" y="4" width="4.5" height="5" rx="1" fill="#F59E0B" />
            <rect x="9.5" y="10.5" width="4.5" height="3.5" rx="1" fill="#52525B" />
          </svg>
          <span>RepoFrame</span>
        </a>
      </div>

      {/* Center: Cmd+K Global Search */}
      <button
        type="button"
        onClick={onOpenSearch}
        aria-label="Open command search (Command K)"
        className="flex-1 max-w-md h-8 px-3 rounded-md bg-[#09090B] border border-[#27272A] hover:border-[#3F3F46] text-left flex items-center justify-between gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] min-w-0"
      >
        <span className="flex items-center gap-2 text-xs text-[#A1A1AA] truncate">
          <Search className="w-3.5 h-3.5 shrink-0 text-[#71717A]" />
          <span className="truncate">Search repos, skills, hex tokens...</span>
        </span>
        <kbd className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[11px] font-mono text-[#A1A1AA] bg-[#18181B] border border-[#27272A] rounded shrink-0">
          ⌘K
        </kbd>
      </button>

      {/* Right: Viewport toggles + GitHub link */}
      <div className="flex items-center gap-2 shrink-0">
        <div
          role="group"
          aria-label="Preview viewport size"
          className="hidden md:flex items-center p-0.5 rounded-md bg-[#09090B] border border-[#27272A]"
        >
          {viewportOptions.map(({id, label, Icon}) => {
            const active = viewport === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onViewportChange(id)}
                aria-label={label}
                aria-pressed={active}
                title={label}
                className={`inline-flex items-center justify-center w-7 h-7 rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] ${
                  active
                    ? 'bg-[#18181B] text-[#F59E0B]'
                    : 'text-[#A1A1AA] hover:text-[#FAFAFA]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
              </button>
            );
          })}
        </div>

        <a
          href="https://github.com/VoltAgent/awesome-design-md"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Browse curated repositories on GitHub"
          className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-md bg-[#18181B] border border-[#27272A] hover:border-[#3F3F46] text-xs font-medium text-[#FAFAFA] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
        >
          <Github className="w-3.5 h-3.5 text-[#A1A1AA]" />
          <span className="hidden sm:inline">GitHub</span>
        </a>
      </div>
    </header>
  );
}
