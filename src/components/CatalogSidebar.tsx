import {Bookmark, Search, X} from 'lucide-react';
import {CategoryFilter, RepoTemplate} from '../types/repo';
import {sanitizeUserInput} from '../utils/sanitize';

const CATEGORY_TABS: CategoryFilter[] = [
  'All',
  'DESIGN.md',
  'Skills',
  'Components',
  '3D/Motion',
];

interface CatalogSidebarProps {
  items: RepoTemplate[];
  allCount: number;
  selectedId: string;
  onSelect: (id: string) => void;
  category: CategoryFilter;
  onCategoryChange: (next: CategoryFilter) => void;
  activeTag: string | null;
  onTagChange: (next: string | null) => void;
  searchQuery: string;
  onSearchChange: (next: string) => void;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onlyFavorites: boolean;
  onToggleOnlyFavorites: () => void;
  availableTags: string[];
  onCloseDrawer?: () => void;
}

export function CatalogSidebar({
  items,
  allCount,
  selectedId,
  onSelect,
  category,
  onCategoryChange,
  activeTag,
  onTagChange,
  searchQuery,
  onSearchChange,
  favorites,
  onToggleFavorite,
  onlyFavorites,
  onToggleOnlyFavorites,
  availableTags,
  onCloseDrawer,
}: CatalogSidebarProps) {
  return (
    <div className="flex flex-col h-full bg-[#111113] text-[#FAFAFA] select-none">
      {/* Header row inside sidebar */}
      <div className="px-3 pt-3 pb-2 border-b border-[#27272A] space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-2 min-w-0">
            <h2 className="text-xs font-semibold tracking-tight text-[#FAFAFA]">
              Reworkable Templates
            </h2>
            <span className="text-[11px] font-mono tabular-nums text-[#71717A]">
              {items.length}/{allCount}
            </span>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={onToggleOnlyFavorites}
              aria-pressed={onlyFavorites}
              title="Filter saved templates"
              className={`inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] ${
                onlyFavorites
                  ? 'bg-[#F59E0B]/15 text-[#F59E0B] border border-[#F59E0B]/40'
                  : 'text-[#A1A1AA] hover:text-[#FAFAFA] border border-transparent hover:bg-[#18181B]'
              }`}
            >
              <Bookmark className="w-3 h-3" />
              <span className="tabular-nums">{favorites.length}</span>
            </button>
            {onCloseDrawer && (
              <button
                type="button"
                onClick={onCloseDrawer}
                aria-label="Close catalog drawer"
                className="lg:hidden inline-flex items-center justify-center w-7 h-7 rounded text-[#A1A1AA] hover:text-[#FAFAFA] hover:bg-[#18181B]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Inline filter input */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-[#71717A] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(sanitizeUserInput(e.target.value, 80))}
            placeholder="Filter by repo, mood, or hex..."
            aria-label="Filter reworkable templates"
            className="w-full h-8 pl-8 pr-7 rounded-md bg-[#09090B] border border-[#27272A] text-xs text-[#FAFAFA] placeholder:text-[#71717A] focus:outline-none focus:border-[#F59E0B]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear filter"
              className="absolute right-2 top-1/2 -translate-y-1/2 text-[#71717A] hover:text-[#FAFAFA]"
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Repository categories"
          className="flex items-center gap-1 overflow-x-auto pb-0.5"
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
                className={`px-2 py-1 rounded text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] ${
                  active
                    ? 'bg-[#18181B] text-[#F59E0B] border border-[#27272A]'
                    : 'text-[#A1A1AA] hover:text-[#FAFAFA] border border-transparent'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Interactive Narrative Mood Tags */}
        <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
          {availableTags.map((tag) => {
            const active = activeTag === tag;
            return (
              <button
                key={tag}
                type="button"
                aria-pressed={active}
                onClick={() => onTagChange(active ? null : tag)}
                className={`px-1.5 py-0.5 rounded text-[11px] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] ${
                  active
                    ? 'bg-[#F59E0B] text-[#09090B] font-medium'
                    : 'bg-[#18181B] text-[#A1A1AA] hover:text-[#FAFAFA] border border-[#27272A]'
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </div>

      {/* Scrollable Repo Template Cards */}
      <div className="flex-1 overflow-y-auto p-2 space-y-1.5">
        {items.length === 0 ? (
          <div className="p-4 text-center space-y-2 border border-[#27272A] rounded-md bg-[#09090B]">
            <p className="text-xs text-[#A1A1AA]">
              No templates match the active filters.
            </p>
            <button
              type="button"
              onClick={() => {
                onCategoryChange('All');
                onTagChange(null);
                onSearchChange('');
                if (onlyFavorites) onToggleOnlyFavorites();
              }}
              className="px-3 py-1.5 rounded text-xs font-medium bg-[#18181B] border border-[#27272A] text-[#FAFAFA] hover:border-[#F59E0B] transition-colors"
            >
              Reset filters
            </button>
          </div>
        ) : (
          items.map((item) => {
            const isSelected = item.id === selectedId;
            const isFavorite = favorites.includes(item.id);
            return (
              <div
                key={item.id}
                className={`group relative rounded-md border transition-colors ${
                  isSelected
                    ? 'bg-[#18181B] border-[#F59E0B]/70'
                    : 'bg-[#09090B]/60 border-[#27272A] hover:border-[#3F3F46] hover:bg-[#18181B]/70'
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    onSelect(item.id);
                    onCloseDrawer?.();
                  }}
                  className="w-full text-left px-3 py-2.5 pr-9 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] rounded-md"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-xs font-medium truncate ${
                        isSelected ? 'text-[#FAFAFA]' : 'text-[#E4E4E7]'
                      }`}
                    >
                      {item.name}
                    </span>
                  </div>

                  {/* Quiet unboxed category · owner + 3 color swatches */}
                  <div className="mt-1 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 text-[11px] text-[#A1A1AA] min-w-0 truncate">
                      <span className="truncate">{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate text-[#71717A]">{item.owner}</span>
                    </div>

                    <div
                      className="flex items-center gap-1 shrink-0"
                      aria-label={`Color tokens ${item.swatches.join(', ')}`}
                    >
                      {item.swatches.map((hex, index) => (
                        <span
                          key={`${item.id}-swatch-${index}`}
                          title={hex}
                          className="w-2.5 h-2.5 rounded-full border border-[#27272A]"
                          style={{backgroundColor: hex}}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Reworkable-for descriptor */}
                  <div className="mt-1.5 text-[11px] text-[#71717A] truncate">
                    <span className="text-[#A1A1AA]">Reworkable for:</span>{' '}
                    <span>{item.reworkableFor.join(' · ')}</span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleFavorite(item.id);
                  }}
                  aria-label={
                    isFavorite
                      ? `Remove ${item.name} from saved`
                      : `Save ${item.name} to favorites`
                  }
                  aria-pressed={isFavorite}
                  className={`absolute right-2 top-2 w-6 h-6 inline-flex items-center justify-center rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] ${
                    isFavorite
                      ? 'text-[#F59E0B]'
                      : 'text-[#52525B] opacity-70 group-hover:opacity-100 hover:text-[#FAFAFA]'
                  }`}
                >
                  <Bookmark
                    className="w-3.5 h-3.5"
                    fill={isFavorite ? 'currentColor' : 'none'}
                  />
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
