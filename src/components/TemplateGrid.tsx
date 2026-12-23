import {ArrowUpRight, Bookmark, Search, Wand2, X} from 'lucide-react';
import {CATEGORY_TABS, FILTER_TAGS, STYLE_TAGS} from '../data/catalog';
import {CatalogRepo, CategoryFilter, StyleTag} from '../types/repo';
import {sanitizeUserInput} from '../utils/sanitize';
import {LiveMiniPreview} from './LiveMiniPreview';

interface TemplateGridProps {
  repos: CatalogRepo[];
  totalCount: number;
  category: CategoryFilter;
  onCategoryChange: (next: CategoryFilter) => void;
  activeStyle: StyleTag | null;
  onStyleChange: (next: StyleTag | null) => void;
  activeTag: string | null;
  onTagChange: (next: string | null) => void;
  searchQuery: string;
  onSearchChange: (next: string) => void;
  onOpenSearch: () => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onlyFavorites: boolean;
  onToggleOnlyFavorites: () => void;
  onSelectRepo: (repo: CatalogRepo) => void;
}

export function TemplateGrid({
  repos,
  totalCount,
  category,
  onCategoryChange,
  activeStyle,
  onStyleChange,
  activeTag,
  onTagChange,
  searchQuery,
  onSearchChange,
  onOpenSearch,
  favorites,
  onToggleFavorite,
  onlyFavorites,
  onToggleOnlyFavorites,
  onSelectRepo,
}: TemplateGridProps) {
  const hasFilters = Boolean(
    category !== 'All' || activeStyle || activeTag || searchQuery || onlyFavorites,
  );

  const resetAll = () => {
    onCategoryChange('All');
    onStyleChange(null);
    onTagChange(null);
    onSearchChange('');
    if (onlyFavorites) onToggleOnlyFavorites();
  };

  return (
    <section id="library" className="w-full bg-[#0A0A0C] scroll-mt-14">
      {/* Sticky Horizontal Filter Pill Bar */}
      <div className="sticky top-14 z-30 w-full bg-[#0A0A0C]/92 backdrop-blur-md border-b border-[#24242C]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-3 space-y-2.5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
            <div
              role="tablist"
              aria-label="Design library categories"
              className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 lg:pb-0"
            >
              {CATEGORY_TABS.map((tab) => {
                const active = category === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => onCategoryChange(tab)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 border cursor-pointer ${
                      active
                        ? 'bg-[#FFFFFF] text-[#0A0A0C] border-[#FFFFFF]'
                        : 'bg-[#121216] text-[#A1A1AA] border-[#24242C] hover:text-[#FAFAFA] hover:border-white/25'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <div className="relative flex-1 lg:w-64">
                <Search className="w-3.5 h-3.5 text-[#71717A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) =>
                    onSearchChange(sanitizeUserInput(e.target.value, 80))
                  }
                  placeholder="Search repos, tags, hex..."
                  aria-label="Search design library"
                  className="w-full h-8 pl-8 pr-12 rounded-full bg-[#121216] border border-[#24242C] text-xs text-[#FAFAFA] placeholder:text-[#71717A] focus:outline-none focus:border-[#C26D44]"
                />
                {searchQuery ? (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#A1A1AA] hover:text-[#FAFAFA] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onOpenSearch}
                    aria-label="Open Cmd+K search modal"
                    className="absolute right-2 top-1/2 -translate-y-1/2 px-1.5 py-0.5 rounded bg-[#1A1A20] border border-[#2E2E38] text-[10px] font-mono text-[#A1A1AA] cursor-pointer"
                  >
                    ⌘K
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={onToggleOnlyFavorites}
                aria-pressed={onlyFavorites}
                className={`inline-flex items-center gap-1.5 h-8 px-3 rounded-full text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  onlyFavorites
                    ? 'bg-[#F59E0B]/15 text-[#FCD34D] border-[#F59E0B]/50'
                    : 'bg-[#121216] text-[#A1A1AA] border-[#24242C] hover:text-[#FAFAFA]'
                }`}
              >
                <Bookmark
                  className="w-3.5 h-3.5"
                  fill={onlyFavorites ? 'currentColor' : 'none'}
                />
                <span className="font-mono tabular-nums">{favorites.length}</span>
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
              <span className="text-[11px] text-[#71717A] mr-1 shrink-0">
                Mood:
              </span>
              {STYLE_TAGS.map((styleTag) => {
                const active = activeStyle === styleTag;
                return (
                  <button
                    key={styleTag}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onStyleChange(active ? null : styleTag)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 border cursor-pointer ${
                      active
                        ? 'bg-[#C26D44]/22 text-[#FDBA74] border-[#C26D44]/60'
                        : 'bg-transparent text-[#A1A1AA] border-[#24242C] hover:text-[#FAFAFA]'
                    }`}
                  >
                    {styleTag}
                  </button>
                );
              })}
              <span className="text-[11px] text-[#71717A] ml-2 mr-1 shrink-0">
                Tag:
              </span>
              {FILTER_TAGS.map((tag) => {
                const active = activeTag === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onTagChange(active ? null : tag)}
                    className={`px-2 py-1 rounded-full text-[11px] font-mono transition-colors whitespace-nowrap shrink-0 border cursor-pointer ${
                      active
                        ? 'bg-[#F59E0B]/18 text-[#FCD34D] border-[#F59E0B]/55'
                        : 'bg-transparent text-[#71717A] border-[#24242C] hover:text-[#FAFAFA]'
                    }`}
                  >
                    #{tag}
                  </button>
                );
              })}
              {hasFilters && (
                <button
                  type="button"
                  onClick={resetAll}
                  className="px-2 py-1 text-[11px] font-medium text-[#C26D44] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Reset
                </button>
              )}
            </div>

            <span className="hidden sm:inline text-[11px] font-mono tabular-nums text-[#71717A] whitespace-nowrap shrink-0">
              {repos.length} / {totalCount} systems
            </span>
          </div>
        </div>
      </div>

      {/* Asymmetric Bento + Live Mini-UI Gallery */}
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {repos.length === 0 ? (
          <div className="rounded-2xl border border-[#24242C] bg-[#121216] p-14 text-center space-y-3">
            <p className="text-sm font-medium text-[#FAFAFA]">
              No design systems match your active filter.
            </p>
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center px-4 py-2 rounded-full bg-[#FFFFFF] text-[#0A0A0C] text-xs font-semibold cursor-pointer"
            >
              Show all {totalCount} systems
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {repos.map((repo, idx) => {
              const isSaved = favorites.includes(repo.id);
              const isFeaturedSpan = !hasFilters && idx === 0;

              return (
                <article
                  key={repo.id}
                  className={`group relative flex flex-col rounded-2xl bg-[#121216] border border-[#24242C] hover:border-[#C26D44]/55 overflow-hidden transition-all duration-200 hover:-translate-y-1 ${
                    isFeaturedSpan ? 'md:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  {/* Live Rendered Micro-UI Preview Frame */}
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => onSelectRepo(repo)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectRepo(repo);
                      }
                    }}
                    className={`relative w-full ${
                      isFeaturedSpan ? 'aspect-[16/9] lg:aspect-[21/10]' : 'aspect-[16/10]'
                    } overflow-hidden border-b border-[#24242C] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C26D44] focus-visible:ring-inset`}
                  >
                    <LiveMiniPreview repo={repo} large={isFeaturedSpan} />

                    {/* Floating Hover Overlay */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/48 transition-colors duration-200 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto">
                      <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#FFFFFF] text-[#0A0A0C] text-[11px] font-semibold shadow-lg">
                        <span>Live Preview</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                      <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#18181D]/92 border border-[#2E2E38] text-[#FAFAFA] text-[11px] font-medium backdrop-blur-md">
                        <Wand2 className="w-3 h-3 text-[#F59E0B]" />
                        <span>Remix Prompt</span>
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(repo.id);
                      }}
                      aria-pressed={isSaved}
                      aria-label={
                        isSaved
                          ? `Remove ${repo.name} from saved`
                          : `Save ${repo.name}`
                      }
                      className={`absolute top-2.5 right-2.5 z-10 w-7 h-7 rounded-full flex items-center justify-center backdrop-blur-md border transition-colors cursor-pointer ${
                        isSaved
                          ? 'bg-[#0A0A0C]/88 border-[#F59E0B]/70 text-[#F59E0B]'
                          : 'bg-[#0A0A0C]/55 border-white/15 text-white/75 hover:text-white'
                      }`}
                    >
                      <Bookmark
                        className="w-3.5 h-3.5"
                        fill={isSaved ? 'currentColor' : 'none'}
                      />
                    </button>
                  </div>

                  {/* Clean Lapa.ninja Card Footer */}
                  <button
                    type="button"
                    onClick={() => onSelectRepo(repo)}
                    className="p-4 text-left flex flex-col gap-1.5 cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2 min-w-0">
                      <h3 className="font-display text-sm font-semibold text-[#FAFAFA] tracking-tight truncate">
                        {repo.name}
                      </h3>
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-[#1A1A20] border border-[#24242C] text-[#A1A1AA] whitespace-nowrap shrink-0">
                        {repo.category}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <p className="text-xs text-[#A1A1AA] truncate">
                        {repo.reworkableFor}
                      </p>
                      <div
                        className="flex items-center gap-1 shrink-0"
                        aria-label={`Color tokens ${repo.swatches.join(', ')}`}
                      >
                        {repo.swatches.map((hex, i) => (
                          <span
                            key={`${repo.id}-dot-${i}`}
                            title={hex}
                            className="w-2.5 h-2.5 rounded-full border border-white/15"
                            style={{backgroundColor: hex}}
                          />
                        ))}
                      </div>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
