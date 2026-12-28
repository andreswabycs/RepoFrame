import {ArrowUpRight, Heart} from 'lucide-react';
import {ShowcaseItem} from '../types/repo';
import {VividCardArt} from './VividCardArt';

interface ParallaxShowcaseCardProps {
  item: ShowcaseItem;
  liked: boolean;
  onToggleLike: (id: string) => void;
  onSelect: (item: ShowcaseItem) => void;
}

/**
 * Crisp cinema-frame showcase card: smooth vertical lift, subtle inner scale,
 * hairline specular rim highlight, top-corner category/engine pill, and clean single-line footer.
 * Replaces wobbly 3D tilt with restrained editorial motion and zero nested buttons.
 */
export function ParallaxShowcaseCard({
  item,
  liked,
  onToggleLike,
  onSelect,
}: ParallaxShowcaseCardProps) {
  return (
    <article className="group flex flex-col gap-2.5">
      <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-zinc-200 dark:border-[#24242C] bg-[#121216] transition-all duration-300 ease-out group-hover:-translate-y-1.5 group-hover:border-[#C26D44]/65 group-hover:shadow-[0_22px_50px_rgba(0,0,0,0.22)] dark:group-hover:shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
        {/* Live art or optional Nano Banana 3 layered image drop-in */}
        <div className="absolute inset-0 transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transform-none">
          {item.layers?.bg && (
            <img
              src={item.layers.bg}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {item.layers?.mid ? (
            <img
              src={item.layers.mid}
              alt={item.title}
              className="absolute inset-0 w-full h-full object-contain"
            />
          ) : (
            <VividCardArt item={item} />
          )}
          {item.layers?.fg && (
            <img
              src={item.layers.fg}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-contain pointer-events-none"
            />
          )}
        </div>

        {/* Subtle directional specular glass sheen on hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background:
              'linear-gradient(125deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.03) 34%, transparent 62%)',
          }}
        />

        {/* Crisp top-left category/engine pill */}
        <span className="pointer-events-none absolute top-2.5 left-2.5 z-[12] inline-flex items-center px-2 py-0.5 rounded-md bg-[#0A0A0C]/78 backdrop-blur-md border border-white/15 font-mono text-[10px] font-medium tracking-wide text-[#FAFAFA]">
          {item.category}
        </span>

        {/* Sibling stretched button for opening the Inspector Modal */}
        <button
          type="button"
          onClick={() => onSelect(item)}
          aria-label={`Inspect ${item.title} live preview`}
          className="absolute inset-0 z-[14] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C26D44] rounded-2xl"
        />

        {/* Hover bottom scrim */}
        <div className="pointer-events-none absolute inset-0 z-[15] bg-gradient-to-t from-black/55 via-black/0 to-transparent flex items-end justify-start p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FAFAFA] text-[#0A0A0C] text-[11px] font-semibold shadow-lg">
            <span>Inspect &amp; Upgrade</span>
            <ArrowUpRight className="w-3 h-3" />
          </span>
        </div>

        {/* Favorite heart toggle (sibling button, zero nesting) */}
        <button
          type="button"
          onClick={() => onToggleLike(item.id)}
          aria-pressed={liked}
          aria-label={liked ? `Unlike ${item.title}` : `Like ${item.title}`}
          className={`absolute top-2.5 right-2.5 z-[16] w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md border transition-colors cursor-pointer ${
            liked
              ? 'bg-[#0A0A0C]/85 border-rose-500/70 text-rose-400'
              : 'bg-[#0A0A0C]/55 border-white/20 text-white/85 opacity-0 group-hover:opacity-100 focus-visible:opacity-100 hover:text-white'
          }`}
        >
          <Heart className="w-3.5 h-3.5" fill={liked ? 'currentColor' : 'none'} />
        </button>
      </div>

      {/* Single-line clean footer */}
      <button
        type="button"
        onClick={() => onSelect(item)}
        className="flex items-center justify-between gap-2 px-0.5 text-left cursor-pointer"
      >
        <h3 className="text-[13px] font-semibold text-zinc-900 dark:text-[#FAFAFA] truncate group-hover:text-[#C26D44] transition-colors">
          {item.title}
        </h3>
        <span className="font-mono text-[11px] text-zinc-500 dark:text-[#A1A1AA] whitespace-nowrap shrink-0">
          {item.badge}
        </span>
      </button>
    </article>
  );
}
