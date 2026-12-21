import {Github, Menu, Search} from 'lucide-react';
import {CategoryFilter} from '../types/repo';

interface TopBarProps {
  onNavigateCategory: (category: CategoryFilter, sectionId: string) => void;
  onOpenSearch: () => void;
  onOpenBuilder: () => void;
  onOpenMobileMenu: () => void;
}

export function TopBar({
  onNavigateCategory,
  onOpenSearch,
  onOpenBuilder,
  onOpenMobileMenu,
}: TopBarProps) {
  const navLinks: {
    label: string;
    category: CategoryFilter;
    sectionId: string;
    action?: 'builder';
  }[] = [
    {label: 'Templates', category: 'All', sectionId: 'templates'},
    {label: 'Web', category: 'Design & UI', sectionId: 'templates'},
    {label: 'Animation', category: 'Animation', sectionId: 'templates'},
    {label: '3D', category: 'Web 3D', sectionId: 'templates'},
    {label: 'Game Dev', category: 'Game Dev', sectionId: 'templates'},
    {label: 'Builder', category: 'All', sectionId: 'templates', action: 'builder'},
  ];

  return (
    <header className="sticky top-0 z-40 h-14 w-full bg-[#0A0A0B]/85 backdrop-blur-xl border-b border-[#26262B]">
      <div className="max-w-[1280px] mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Left: Mobile Drawer Trigger / Desktop Brand Mark */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#131316] border border-[#26262B] text-[#F4F4F5]"
          >
            <Menu className="w-4 h-4" />
          </button>

          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({top: 0, behavior: 'smooth'});
            }}
            className="hidden md:inline-flex items-center gap-2 text-[#F4F4F5] font-semibold tracking-tight text-sm whitespace-nowrap shrink-0"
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
                fill="#131316"
                stroke="#26262B"
                strokeWidth="1.25"
              />
              <rect x="4.5" y="4.5" width="3.5" height="9" rx="1" fill="#F4F4F5" />
              <rect x="9.5" y="4.5" width="4" height="4.5" rx="1" fill="#C26D44" />
              <rect x="9.5" y="10" width="4" height="3.5" rx="1" fill="#52525B" />
            </svg>
            <span>RepoFrame</span>
          </a>
        </div>

        {/* Mobile Centered Brand Mark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({top: 0, behavior: 'smooth'});
          }}
          className="md:hidden inline-flex items-center gap-1.5 text-[#F4F4F5] font-semibold tracking-tight text-sm whitespace-nowrap shrink-0"
        >
          <span className="w-2.5 h-2.5 rounded-sm bg-[#C26D44]" />
          <span>RepoFrame</span>
        </a>

        {/* Center Pill Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1 px-1.5 py-1 rounded-full bg-[#131316] border border-[#26262B]"
        >
          {navLinks.map((link) => (
            <button
              key={link.label}
              type="button"
              onClick={() =>
                link.action === 'builder'
                  ? onOpenBuilder()
                  : onNavigateCategory(link.category, link.sectionId)
              }
              className="px-3 py-1 rounded-full text-xs font-medium text-[#A1A1AA] hover:text-[#F4F4F5] hover:bg-[#1C1C21] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Open Command K search"
            className="inline-flex items-center justify-center w-8 h-8 md:w-auto md:px-2.5 gap-1.5 rounded-full text-xs text-[#A1A1AA] hover:text-[#F4F4F5] bg-[#131316] border border-[#26262B] transition-colors cursor-pointer"
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden lg:inline font-mono text-[10px]">⌘K</span>
          </button>

          <a
            href="https://github.com/VoltAgent/awesome-design-md"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Repository"
            className="hidden sm:inline-flex items-center gap-1.5 h-8 px-3 rounded-full bg-[#131316] border border-[#26262B] hover:border-white/25 text-xs font-medium text-[#F4F4F5] transition-colors whitespace-nowrap shrink-0"
          >
            <Github className="w-3.5 h-3.5 text-[#A1A1AA]" />
            <span className="hidden lg:inline">GitHub</span>
          </a>

          <button
            type="button"
            onClick={onOpenBuilder}
            className="hidden md:inline-flex items-center justify-center h-8 px-4 rounded-full bg-[#FFFFFF] text-[#0A0A0B] hover:bg-white/90 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Launch Builder
          </button>
        </div>
      </div>
    </header>
  );
}
