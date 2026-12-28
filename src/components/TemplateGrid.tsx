import {
  AvailabilityFilter,
  GallerySort,
  ShowcaseCategory,
  ShowcaseItem,
} from '../types/repo';
import {ParallaxShowcaseCard} from './ParallaxShowcaseCard';

interface TemplateGridProps {
  items: ShowcaseItem[];
  sort: GallerySort;
  onSortChange: (next: GallerySort) => void;
  category: ShowcaseCategory;
  onCategoryChange: (next: ShowcaseCategory) => void;
  availability: AvailabilityFilter;
  onAvailabilityChange: (next: AvailabilityFilter) => void;
  likedIds: string[];
  onToggleLike: (id: string) => void;
  onSelectItem: (item: ShowcaseItem) => void;
}

const SORT_OPTIONS: GallerySort[] = ['Featured', 'Popular', 'Recent'];
const CATEGORY_OPTIONS: ShowcaseCategory[] = [
  'All',
  'Design Systems',
  'Camera & Light',
  'Animation & Motion',
  'Web 3D',
  'Game Dev',
];
const AVAILABILITY_OPTIONS: AvailabilityFilter[] = ['All', 'Free', 'Paid'];

export function TemplateGrid({
  items,
  sort,
  onSortChange,
  category,
  onCategoryChange,
  availability,
  onAvailabilityChange,
  likedIds,
  onToggleLike,
  onSelectItem,
}: TemplateGridProps) {
  return (
    <section
      id="library"
      className="w-full bg-[#F8F8FA] dark:bg-[#0A0A0C] scroll-mt-14 transition-colors"
    >
      {/* Sticky Filter Bar */}
      <div className="sticky top-14 z-30 w-full bg-white/92 dark:bg-[#0A0A0C]/92 backdrop-blur-md border-b border-zinc-200 dark:border-[#24242C]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col xl:flex-row xl:items-center justify-between gap-3">
          {/* Left segmented pills: Featured | Popular | Recent */}
          <div className="flex items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Sort templates"
              className="inline-flex items-center p-1 rounded-full bg-zinc-100 dark:bg-[#121216] border border-zinc-200 dark:border-[#24242C] shrink-0"
            >
              {SORT_OPTIONS.map((opt) => {
                const active = sort === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => onSortChange(opt)}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#0A0A0C] text-[#FAFAFA] dark:bg-[#FFFFFF] dark:text-[#0A0A0C]'
                        : 'text-zinc-600 dark:text-[#A1A1AA] hover:text-zinc-950 dark:hover:text-[#FAFAFA]'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {/* Availability toggle on compact screens */}
            <div
              role="group"
              aria-label="Filter by availability"
              className="xl:hidden inline-flex items-center p-1 rounded-full bg-zinc-100 dark:bg-[#121216] border border-zinc-200 dark:border-[#24242C] shrink-0"
            >
              {AVAILABILITY_OPTIONS.map((opt) => {
                const active = availability === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onAvailabilityChange(opt)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#0A0A0C] text-[#FAFAFA] dark:bg-[#1A1A20] dark:text-[#FAFAFA]'
                        : 'text-zinc-600 dark:text-[#A1A1AA]'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Center category chips */}
          <div
            role="tablist"
            aria-label="Filter by category"
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 xl:pb-0"
          >
            {CATEGORY_OPTIONS.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onCategoryChange(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#0A0A0C] text-[#FAFAFA] border-[#0A0A0C] dark:bg-[#FFFFFF] dark:text-[#0A0A0C] dark:border-[#FFFFFF]'
                      : 'bg-zinc-50 dark:bg-[#121216] text-zinc-600 dark:text-[#A1A1AA] border-zinc-200 dark:border-[#24242C] hover:text-zinc-950 dark:hover:text-[#FAFAFA]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Right availability filter (desktop) */}
          <div
            role="group"
            aria-label="Availability filter"
            className="hidden xl:inline-flex items-center p-1 rounded-full bg-zinc-100 dark:bg-[#121216] border border-zinc-200 dark:border-[#24242C] shrink-0"
          >
            {AVAILABILITY_OPTIONS.map((opt) => {
              const active = availability === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onAvailabilityChange(opt)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#0A0A0C] text-[#FAFAFA] dark:bg-[#24242C] dark:text-[#FAFAFA]'
                      : 'text-zinc-600 dark:text-[#A1A1AA] hover:text-zinc-950 dark:hover:text-[#FAFAFA]'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3-Column Cinema-Frame Card Grid */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {items.length === 0 ? (
          <div className="rounded-2xl border border-zinc-200 dark:border-[#24242C] bg-white dark:bg-[#121216] p-14 text-center space-y-3">
            <p className="text-sm font-medium text-zinc-900 dark:text-[#FAFAFA]">
              No templates match those filters.
            </p>
            <button
              type="button"
              onClick={() => {
                onSortChange('Featured');
                onCategoryChange('All');
                onAvailabilityChange('All');
              }}
              className="inline-flex items-center px-4 py-2 rounded-full bg-[#0A0A0C] text-[#FAFAFA] dark:bg-[#FFFFFF] dark:text-[#0A0A0C] text-xs font-semibold cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {items.map((item) => (
              <ParallaxShowcaseCard
                key={item.id}
                item={item}
                liked={likedIds.includes(item.id)}
                onToggleLike={onToggleLike}
                onSelect={onSelectItem}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
