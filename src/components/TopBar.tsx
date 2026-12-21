import {Github, Menu} from 'lucide-react';
import {CategoryFilter} from '../types/repo';

interface TopBarProps {
  onNavigateCategory: (cat: CategoryFilter, sectionId: string) => void;
  onOpenLibrary: () => void;
  onOpenMobileMenu: () => void;
}

export function TopBar({
  onNavigateCategory,
  onOpenLibrary,
  onOpenMobileMenu,
}: TopBarProps) {
  const navLinks: {label: string; cat: CategoryFilter; target: string}[] = [
    {label: 'Library', cat: 'All', target: 'library'},
    {label: 'How it works', cat: 'All', target: 'how-it-works'},
    {label: 'Stacks', cat: 'All', target: 'stacks'},
    {label: 'Web 3D', cat: 'Web 3D & Shaders', target: 'library'},
    {label: 'Game Dev', cat: 'Game Dev & MCPs', target: 'library'},
  ];

  return (
    <header className="sticky top-0 z-40 h-14 w-full bg-[#0A0A0C]/82 backdrop-blur-md border-b border-[#24242C]">
      <div className="max-w-[1320px] mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Mobile: left drawer trigger */}
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#A1A1AA] hover:text-[#FAFAFA] hover:bg-[#1A1A20] transition-colors shrink-0 cursor-pointer"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Brand mark — centered on mobile, left on desktop */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onNavigateCategory('All', 'top');
            window.scrollTo({top: 0, behavior: 'smooth'});
          }}
          className="inline-flex items-center gap-2 font-display text-[15px] font-bold tracking-tight text-[#FAFAFA] whitespace-nowrap shrink-0"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 18 18"
            fill="none"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect x="1.5" y="1.5" width="6.25" height="6.25" rx="1.5" fill="#C26D44" />
            <rect x="10.25" y="1.5" width="6.25" height="6.25" rx="1.5" fill="#FAFAFA" />
            <rect x="1.5" y="10.25" width="6.25" height="6.25" rx="1.5" stroke="#71717A" strokeWidth="1.4" />
            <rect x="10.25" y="10.25" width="6.25" height="6.25" rx="1.5" fill="#F59E0B" />
          </svg>
          <span>Gridcraft</span>
        </a>

        {/* Spacer on mobile to visually center the brand mark */}
        <div className="w-9 md:hidden shrink-0" aria-hidden="true" />

        {/* Desktop center nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-xs font-medium text-[#A1A1AA]"
        >
          {navLinks.map((link) => (
            <button
              key={link.label}
              type="button"
              onClick={() => onNavigateCategory(link.cat, link.target)}
              className="hover:text-[#FAFAFA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Desktop right controls */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub repository"
            className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-[#2E2E38] bg-[#121216] text-[#A1A1AA] hover:text-[#FAFAFA] transition-colors"
          >
            <Github className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={onOpenLibrary}
            className="inline-flex items-center justify-center h-8 px-4 rounded-full bg-[#FFFFFF] text-[#0A0A0C] hover:opacity-90 text-xs font-semibold transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
          >
            Open Library
          </button>
        </div>
      </div>
    </header>
  );
}
