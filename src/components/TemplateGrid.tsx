import {Bookmark, Search, X} from 'lucide-react';
import {CATEGORY_TABS, NARRATIVE_MOOD_CHIPS} from '../data/catalog';
import {CatalogRepo, CategoryFilter} from '../types/repo';
import {sanitizeUserInput} from '../utils/sanitize';
import {TemplatePreviewTile} from './TemplatePreviewTile';

interface TemplateGridProps {
  repos: CatalogRepo[];
  totalCount: number;
  category: CategoryFilter;
  onCategoryChange: (next: CategoryFilter) => void;
  activeMood: string | null;
  onMoodChange: (next: string | null) => void;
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
  activeMood,
  onMoodChange,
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
      id="explore"
      className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 scroll-mt-16"
    >
      {/* Section Heading */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-medium text-[#D97706] mb-1.5">
            Curated repository library
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#FAFAFA]">
            Reworkable templates & skills
          </h2>
          <p className="text-sm text-[#A1A1AA] mt-1">
            {repos.length} of {totalCount} repositories ready to map into your
            product narrative.
          </p>
        </div>

        {/* Favorites Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleOnlyFavorites}
            aria-pressed={onlyFavorites}
            className={`inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap ${
              onlyFavorites
                ? 'bg-[#FFFFFF] text-[#08080A] border-[#FFFFFF]'
                : 'bg-[#111114] text-[#FAFAFA] border-white/10 hover:border-white/25'
            }`}
          >
            <Bookmark
              className="w-3.5 h-3.5"
              fill={onlyFavorites ? 'currentColor' : 'none'}
            />
            <span>Saved</span>
            <span className="font-mono tabular-nums opacity-75">
              {favorites.length}
            </span>
          </button>
        </div>
      </div>

      {/* Filter Bar: Search + Category Tabs + Mood Chips */}
      <div className="space-y-3 mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* Category Tabs */}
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
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 border ${
                    active
                      ? 'bg-[#FFFFFF] text-[#08080A] border-[#FFFFFF]'
                      : 'bg-[#111114] text-[#A1A1AA] border-white/10 hover:text-[#FAFAFA] hover:border-white/20'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          {/* Search Input (triggers live filter or Cmd+K) */}
          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="w-3.5 h-3.5 text-[#71717A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) =>
                onSearchChange(sanitizeUserInput(e.target.value, 80))
              }
              placeholder="Filter repos, skills, hex..."
              aria-label="Filter repository templates"
              className="w-full h-9 pl-9 pr-14 rounded-lg bg-[#111114] border border-white/10 text-xs text-[#FAFAFA] placeholder:text-[#71717A] focus:outline-none focus:border-white/30"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#A1A1AA] hover:text-[#FAFAFA]"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onOpenSearch}
                aria-label="Open Command K search"
                className="absolute right-2 top-1/2 -translate-y-1/2 px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] font-mono text-[#A1A1AA] hover:text-[#FAFAFA]"
              >
                ⌘K
              </button>
            )}
          </div>
        </div>

        {/* Narrative Mood Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          <span className="text-[11px] text-[#71717A] mr-1 shrink-0">Mood:</span>
          {NARRATIVE_MOOD_CHIPS.map((mood) => {
            const active = activeMood === mood;
            return (
              <button
                key={mood}
                type="button"
                aria-pressed={active}
                onClick={() => onMoodChange(active ? null : mood)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-medium capitalize transition-colors whitespace-nowrap shrink-0 border ${
                  active
                    ? 'bg-[#D97706]/20 text-[#FCD34D] border-[#D97706]/50'
                    : 'bg-transparent text-[#A1A1AA] border-white/10 hover:text-[#FAFAFA] hover:border-white/25'
                }`}
              >
                {mood}
              </button>
            );
          })}
          {(activeMood || category !== 'All' || searchQuery || onlyFavorites) && (
            <button
              type="button"
              onClick={() => {
                onCategoryChange('All');
                onMoodChange(null);
                onSearchChange('');
                if (onlyFavorites) onToggleOnlyFavorites();
              }}
              className="px-2.5 py-1 text-[11px] text-[#D97706] hover:text-[#FCD34D] whitespace-nowrap shrink-0 ml-1"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* 3-Column Visual Template Showcase Grid */}
      {repos.length === 0 ? (
        <div className="rounded-xl border border-white/10 bg-[#111114] p-12 text-center space-y-3">
          <p className="text-sm text-[#FAFAFA] font-medium">
            No repositories match your current filter.
          </p>
          <p className="text-xs text-[#A1A1AA]">
            Try clearing the search term, switching categories, or browsing all
            saved templates.
          </p>
          <button
            type="button"
            onClick={() => {
              onCategoryChange('All');
              onMoodChange(null);
              onSearchChange('');
              if (onlyFavorites) onToggleOnlyFavorites();
            }}
            className="mt-2 inline-flex items-center px-4 py-2 rounded-lg bg-[#FFFFFF] text-[#08080A] text-xs font-semibold hover:bg-white/90 transition-colors"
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
                className="group relative flex flex-col rounded-xl bg-[#111114] border border-white/[0.08] hover:border-white/[0.22] overflow-hidden transition-colors"
              >
                {/* Clickable 16:10 Visual Preview Tile + Metadata */}
                <button
                  type="button"
                  onClick={() => onSelectRepo(repo)}
                  className="text-left flex flex-col flex-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97706] focus-visible:ring-inset"
                >
                  <div className="w-full overflow-hidden border-b border-white/[0.08]">
                    <div className="transition-transform duration-300 ease-out group-hover:scale-[1.03]">
                      <TemplatePreviewTile repo={repo} />
                    </div>
                  </div>

                  <div className="p-4 flex flex-col flex-1 justify-between gap-2.5">
                    <div>
                      <div className="flex items-start justify-between gap-2 pr-7">
                        <h3 className="text-sm font-semibold text-[#FAFAFA] tracking-tight truncate">
                          {repo.name}
                        </h3>
                      </div>

                      <div className="mt-1 flex items-center justify-between gap-2 text-xs text-[#A1A1AA]">
                        <span className="truncate">
                          {repo.category} · {repo.owner}
                        </span>
                        <div
                          className="flex items-center gap-1 shrink-0"
                          aria-label={`Swatches ${repo.swatches.join(', ')}`}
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
                      <span className="text-[#FAFAFA]/80">Reworkable for:</span>{' '}
                      {repo.reworkableFor}
                    </p>
                  </div>
                </button>

                {/* Save / Favorite Button */}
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
                  className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md border transition-colors ${
                    isSaved
                      ? 'bg-[#08080A]/80 border-[#D97706]/60 text-[#F59E0B]'
                      : 'bg-[#08080A]/60 border-white/15 text-[#FAFAFA]/75 hover:text-[#FAFAFA] hover:bg-[#08080A]/85'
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
