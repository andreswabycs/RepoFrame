import {Bookmark, Search, X} from 'lucide-react';
import {CATEGORY_TABS, FILTER_TAGS} from '../data/catalog';
import {CatalogRepo, CategoryFilter} from '../types/repo';
import {sanitizeUserInput} from '../utils/sanitize';
import {TemplatePreviewTile} from './TemplatePreviewTile';

interface TemplateGridProps {
  repos: CatalogRepo[];
  totalCount: number;
  category: CategoryFilter;
  onCategoryChange: (next: CategoryFilter) => void;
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
  return (
    <section
      id="templates"
      className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-20 scroll-mt-16"
    >
      {/* Heading Row */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-mono text-[#C26D44] mb-1.5">
            Curated repository library
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F4F4F5]">
            Templates &amp; sections, ready to rework
          </h2>
          <p className="text-sm text-[#A1A1AA] mt-1 tabular-nums">
            Showing {repos.length} of {totalCount} deduplicated repositories.
          </p>
        </div>

        <button
          type="button"
          onClick={onToggleOnlyFavorites}
          aria-pressed={onlyFavorites}
          className={`inline-flex items-center gap-1.5 h-9 px-4 rounded-full text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            onlyFavorites
              ? 'bg-[#FFFFFF] text-[#0A0A0B] border-[#FFFFFF]'
              : 'bg-[#131316] text-[#F4F4F5] border-[#26262B] hover:border-white/25'
          }`}
        >
          <Bookmark
            className="w-3.5 h-3.5"
            fill={onlyFavorites ? 'currentColor' : 'none'}
          />
          <span>Favorites</span>
          <span className="font-mono tabular-nums opacity-75">
            {favorites.length}
          </span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="space-y-3 mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* Category Pills */}
          <div
            role="tablist"
            aria-label="Template categories"
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 lg:pb-0"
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
                      ? 'bg-[#FFFFFF] text-[#0A0A0B] border-[#FFFFFF]'
                      : 'bg-[#131316] text-[#A1A1AA] border-[#26262B] hover:text-[#F4F4F5] hover:border-white/20'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="w-3.5 h-3.5 text-[#71717A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) =>
                onSearchChange(sanitizeUserInput(e.target.value, 80))
              }
              placeholder="Filter repos, tags, hex..."
              aria-label="Filter repositories"
              className="w-full h-9 pl-9 pr-14 rounded-full bg-[#131316] border border-[#26262B] text-xs text-[#F4F4F5] placeholder:text-[#71717A] focus:outline-none focus:border-[#C26D44]"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear filter"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A1A1AA] hover:text-[#F4F4F5]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onOpenSearch}
                aria-label="Open global Command K search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 px-1.5 py-0.5 rounded bg-[#1C1C21] border border-[#26262B] text-[10px] font-mono text-[#A1A1AA] hover:text-[#F4F4F5]"
              >
                ⌘K
              </button>
            )}
          </div>
        </div>

        {/* Tag Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          <span className="text-[11px] text-[#71717A] mr-1 shrink-0">Tags:</span>
          {FILTER_TAGS.map((tag) => {
            const active = activeTag === tag;
            return (
              <button
                key={tag}
                type="button"
                aria-pressed={active}
                onClick={() => onTagChange(active ? null : tag)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 border cursor-pointer ${
                  active
                    ? 'bg-[#C26D44]/25 text-[#FDBA74] border-[#C26D44]/60'
                    : 'bg-transparent text-[#A1A1AA] border-[#26262B] hover:text-[#F4F4F5] hover:border-white/25'
                }`}
              >
                {tag}
              </button>
            );
          })}
          {(activeTag || category !== 'All' || searchQuery || onlyFavorites) && (
            <button
              type="button"
              onClick={() => {
                onCategoryChange('All');
                onTagChange(null);
                onSearchChange('');
                if (onlyFavorites) onToggleOnlyFavorites();
              }}
              className="px-2.5 py-1 text-[11px] text-[#C26D44] hover:text-[#FDBA74] whitespace-nowrap shrink-0 ml-1 cursor-pointer"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* 3-Column Visual Template Gallery Grid */}
      {repos.length === 0 ? (
        <div className="rounded-xl border border-[#26262B] bg-[#131316] p-12 text-center space-y-3">
          <p className="text-sm text-[#F4F4F5] font-medium">
            No repositories match your current filter.
          </p>
          <button
            type="button"
            onClick={() => {
              onCategoryChange('All');
              onTagChange(null);
              onSearchChange('');
              if (onlyFavorites) onToggleOnlyFavorites();
            }}
            className="inline-flex items-center px-4 py-2 rounded-full bg-[#FFFFFF] text-[#0A0A0B] text-xs font-semibold hover:bg-white/90 transition-colors cursor-pointer"
          >
            Show all {totalCount} templates
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {repos.map((repo) => {
            const isSaved = favorites.includes(repo.id);
            return (
              <article
                key={repo.id}
                className="group relative flex flex-col rounded-xl bg-[#131316] border border-[#26262B] hover:border-white/25 overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => onSelectRepo(repo)}
                  className="text-left flex flex-col flex-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C26D44] focus-visible:ring-inset cursor-pointer"
                >
                  <div className="w-full overflow-hidden border-b border-[#26262B]">
                    <div className="transition-transform duration-300 ease-out group-hover:scale-[1.03]">
                      <TemplatePreviewTile repo={repo} />
                    </div>
                  </div>

                  <div className="p-4 flex flex-col flex-1 justify-between gap-2.5">
                    <div className="space-y-1.5">
                      <div className="flex items-start justify-between gap-2 pr-7">
                        <h3 className="text-sm font-semibold text-[#F4F4F5] tracking-tight truncate">
                          {repo.name}
                        </h3>
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-[#1C1C21] border border-[#26262B] text-[#A1A1AA] whitespace-nowrap">
                          {repo.category}
                        </span>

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
                    </div>

                    <p className="text-xs text-[#A1A1AA] line-clamp-1">
                      {repo.reworkableFor}
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleFavorite(repo.id);
                  }}
                  aria-label={
                    isSaved
                      ? `Remove ${repo.name} from favorites`
                      : `Save ${repo.name} to favorites`
                  }
                  aria-pressed={isSaved}
                  className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md border transition-colors cursor-pointer ${
                    isSaved
                      ? 'bg-[#0A0A0B]/85 border-[#C26D44]/70 text-[#FDBA74]'
                      : 'bg-[#0A0A0B]/60 border-white/15 text-[#F4F4F5]/75 hover:text-[#F4F4F5]'
                  }`}
                >
                  <Bookmark
                    className="w-3.5 h-3.5"
                    fill={isSaved ? 'currentColor' : 'none'}
                  />
                </button>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
