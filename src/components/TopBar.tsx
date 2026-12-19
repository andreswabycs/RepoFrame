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
  const navItems: {label: string; category: CategoryFilter; sectionId: string}[] = [
    {label: 'Explore', category: 'All', sectionId: 'explore'},
    {label: 'Design', category: 'Design Systems', sectionId: 'explore'},
    {label: 'Game Dev', category: 'Game Dev', sectionId: 'explore'},
    {label: '3D & Motion', category: '3D & Motion', sectionId: 'explore'},
    {label: 'Stack', category: 'All', sectionId: 'workflow'},
  ];

  return (
    <header className="sticky top-0 z-40 h-14 w-full bg-[#08080A]/80 backdrop-blur-xl border-b border-white/[0.08]">
      <div className="max-w-[1280px] mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Left: Mobile Drawer Trigger / Desktop Brand Mark */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#A1A1AA] hover:text-[#FAFAFA] hover:bg-white/5 transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>

          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({top: 0, behavior: 'smooth'});
            }}
            className="hidden md:inline-flex items-center gap-2 text-[#FAFAFA] font-semibold tracking-tight text-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706] rounded"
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
                fill="#111114"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="1.25"
              />
              <rect x="4.5" y="4.5" width="3.5" height="9" rx="1" fill="#FAFAFA" />
              <rect x="9.5" y="4.5" width="4" height="4.5" rx="1" fill="#F59E0B" />
              <rect x="9.5" y="10" width="4" height="3.5" rx="1" fill="rgba(255,255,255,0.28)" />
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
          className="md:hidden inline-flex items-center gap-1.5 text-[#FAFAFA] font-semibold tracking-tight text-sm whitespace-nowrap shrink-0"
        >
          <span className="w-2.5 h-2.5 rounded-sm bg-[#F59E0B]" />
          <span>RepoFrame</span>
        </a>

        {/* Desktop Centered Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-xs font-medium text-[#A1A1AA]"
        >
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => onNavigateCategory(item.category, item.sectionId)}
              className="hover:text-[#FAFAFA] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706] rounded"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search repositories (Command K)"
            className="inline-flex items-center justify-center w-8 h-8 md:w-auto md:px-2.5 gap-1.5 rounded-lg text-xs text-[#A1A1AA] hover:text-[#FAFAFA] hover:bg-white/5 border border-transparent md:border-white/10 transition-colors"
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden lg:inline font-mono text-[10px]">⌘K</span>
          </button>

          <a
            href="https://github.com/VoltAgent/awesome-design-md"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Browse repositories on GitHub"
            className="hidden sm:inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg text-xs font-medium text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors whitespace-nowrap shrink-0"
          >
            <Github className="w-3.5 h-3.5" />
            <span className="hidden lg:inline">GitHub</span>
          </a>

          <button
            type="button"
            onClick={onOpenBuilder}
            className="hidden md:inline-flex items-center justify-center h-8 px-3.5 rounded-full bg-[#FFFFFF] text-[#08080A] hover:bg-white/90 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706]"
          >
            Open Prompt Builder
          </button>
        </div>
      </div>
    </header>
  );
}
