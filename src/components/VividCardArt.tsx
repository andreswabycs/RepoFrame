import {useState} from 'react';
import {ShowcaseItem} from '../types/repo';
import {LiveMiniPreview} from './LiveMiniPreview';

interface VividCardArtProps {
  item: ShowcaseItem;
  interactive?: boolean;
  customHeadline?: string;
  customSubtitle?: string;
}

const DIAL_WORDS = ['SHOP', 'PLAY', 'SWIM'];

/**
 * Renders the 12 vivid, high-contrast, animated micro-UI hero scenes
 * (with real interactivity inside the Inspector Modal), and delegates
 * additional curated library records to LiveMiniPreview.
 */
export function VividCardArt({
  item,
  interactive = false,
  customHeadline,
  customSubtitle,
}: VividCardArtProps) {
  const [dialIndex, setDialIndex] = useState(0);
  const [toastPopped, setToastPopped] = useState(false);

  const cycleDial = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setDialIndex((prev) => (prev + 1) % DIAL_WORDS.length);
  };

  if (!item.archetype) {
    return (
      <LiveMiniPreview
        repo={item.repoRef}
        large={interactive}
        narrative={
          customHeadline
            ? {
                productName: customHeadline,
                narrativeArc: customSubtitle ?? item.subtitle,
                visualMood: item.mood,
              }
            : undefined
        }
      />
    );
  }

  const head = customHeadline?.trim();
  const sub = customSubtitle?.trim();
  const scaleLg = interactive;

  switch (item.archetype) {
    // 1. Combination padlock hero (#FACC15 electric yellow + spinning dial SVG)
    case 'padlock-shop': {
      const activeWord = DIAL_WORDS[dialIndex];
      return (
        <div
          className="relative w-full h-full overflow-hidden flex items-center justify-between px-5 py-4 select-none"
          style={{backgroundColor: '#FACC15', color: '#0A0A0C'}}
        >
          <div className="relative z-10 flex flex-col justify-between h-full max-w-[58%]">
            <span className="font-mono text-[9px] font-semibold tracking-wider text-black/65">
              LOCK SERIES 04
            </span>
            <div className="space-y-1">
              <div
                className={`font-display font-extrabold tracking-[-0.055em] leading-[0.9] ${
                  scaleLg ? 'text-4xl sm:text-6xl' : 'text-2xl sm:text-[26px]'
                }`}
              >
                {head ? (
                  head
                ) : (
                  <>
                    LOCK IT.
                    <br />
                    GO {activeWord}
                  </>
                )}
              </div>
              {scaleLg && (
                <p className="text-xs sm:text-sm font-medium text-black/75 pt-1 max-w-xs">
                  {sub || 'Click the padlock dials to spin between SHOP, PLAY, and SWIM.'}
                </p>
              )}
            </div>
            <span className="font-mono text-[9px] font-semibold text-black/70">
              {interactive ? 'Click dial to spin' : 'Click to inspect live'}
            </span>
          </div>

          {interactive ? (
            <button
              type="button"
              onClick={cycleDial}
              aria-label={`Spin combination padlock dial, currently ${activeWord}`}
              className="relative z-10 flex flex-col items-center justify-center shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black rounded-2xl transition-transform duration-200 hover:scale-105 active:scale-95"
            >
            <svg
              viewBox="0 0 120 144"
              className={scaleLg ? 'w-36 h-44 sm:w-44 sm:h-52' : 'w-20 h-24 sm:w-24 sm:h-28'}
              aria-hidden="true"
            >
              {/* Shackle */}
              <path
                d="M32 62 V38 C32 20, 88 20, 88 38 V62"
                fill="none"
                stroke="#0A0A0C"
                strokeWidth="12"
                strokeLinecap="round"
              />
              {/* Lock body */}
              <rect x="14" y="54" width="92" height="78" rx="18" fill="#0A0A0C" />
              {/* Dial window */}
              <rect x="26" y="76" width="68" height="32" rx="6" fill="#27272A" />
              {/* Spinning letter tumblers */}
              {activeWord.split('').map((ch, idx) => (
                <g key={`${ch}-${idx}`}>
                  <rect
                    x={29 + idx * 16}
                    y="79"
                    width="14"
                    height="26"
                    rx="3"
                    fill="#FACC15"
                  />
                  <text
                    x={36 + idx * 16}
                    y="97"
                    textAnchor="middle"
                    fill="#0A0A0C"
                    fontSize="13"
                    fontWeight="800"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {ch}
                  </text>
                </g>
              ))}
              {/* Subtle highlight bar */}
              <rect x="26" y="64" width="24" height="4" rx="2" fill="#FFFFFF" opacity="0.18" />
            </svg>
            </button>
          ) : (
            <div className="relative z-10 flex flex-col items-center justify-center shrink-0 pointer-events-none">
              <svg
                viewBox="0 0 120 144"
                className="w-20 h-24 sm:w-24 sm:h-28"
                aria-hidden="true"
              >
                <path
                  d="M32 62 V38 C32 20, 88 20, 88 38 V62"
                  fill="none"
                  stroke="#0A0A0C"
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                <rect x="14" y="54" width="92" height="78" rx="18" fill="#0A0A0C" />
                <rect x="26" y="76" width="68" height="32" rx="6" fill="#27272A" />
                {activeWord.split('').map((ch, idx) => (
                  <g key={`${ch}-${idx}`}>
                    <rect
                      x={29 + idx * 16}
                      y="79"
                      width="14"
                      height="26"
                      rx="3"
                      fill="#FACC15"
                    />
                    <text
                      x={36 + idx * 16}
                      y="97"
                      textAnchor="middle"
                      fill="#0A0A0C"
                      fontSize="13"
                      fontWeight="800"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {ch}
                    </text>
                  </g>
                ))}
                <rect x="26" y="64" width="24" height="4" rx="2" fill="#FFFFFF" opacity="0.18" />
              </svg>
            </div>
          )}
        </div>
      );
    }

    // 2. Kitchens made to fit (#4F46E5 cobalt + animated yellow/orange measuring tape)
    case 'kitchens-measure':
      return (
        <div
          className="relative w-full h-full overflow-hidden flex flex-col justify-between p-5 select-none"
          style={{backgroundColor: '#4F46E5', color: '#FFFFFF'}}
        >
          <div className="flex items-center justify-between font-mono text-[9px] text-indigo-100/80">
            <span>MILLWORK CO.</span>
            <span className="tabular-nums">2400 MM</span>
          </div>

          <div
            className={`font-display font-extrabold tracking-[-0.045em] leading-[0.94] ${
              scaleLg ? 'text-4xl sm:text-6xl' : 'text-[23px] sm:text-[26px]'
            }`}
          >
            {head || (
              <>
                Kitchens
                <br />
                made to fit.
              </>
            )}
          </div>

          {/* Animated extending yellow/orange measuring tape bar */}
          <div className="space-y-1.5">
            {scaleLg && sub && (
              <p className="text-xs sm:text-sm text-indigo-100/85 max-w-md">{sub}</p>
            )}
            <div className="flex items-center gap-0">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-md bg-[#F97316] border-2 border-[#0A0A0C] flex items-center justify-center shrink-0">
                <div className="w-2 h-2 rounded-full bg-[#0A0A0C]" />
              </div>
              <div className="flex-1 h-5 bg-[#FACC15] border-y-2 border-r-2 border-[#0A0A0C] overflow-hidden anim-tape">
                <div className="w-full h-full flex items-end justify-between px-1.5">
                  {Array.from({length: 14}).map((_, i) => (
                    <span
                      key={i}
                      className="w-[1.5px] bg-[#0A0A0C]"
                      style={{height: i % 2 === 0 ? '60%' : '35%'}}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    // 3. Kickflip skateboard hero (#FFE500 + #0033FF floating skateboard)
    case 'kickflip-land':
      return (
        <div
          className="relative w-full h-full overflow-hidden flex flex-col justify-between p-5 select-none"
          style={{backgroundColor: '#FFE500', color: '#0033FF'}}
        >
          <div className="flex items-center justify-between font-mono text-[9px] font-bold">
            <span>DECK LAB</span>
            <span>09.26</span>
          </div>

          <div className="relative flex items-center justify-center flex-1 my-auto">
            <div
              className={`font-display font-extrabold tracking-[-0.06em] leading-none text-center ${
                scaleLg ? 'text-7xl sm:text-9xl' : 'text-[56px] sm:text-[62px]'
              }`}
            >
              {head ? head.slice(0, 8).toUpperCase() : 'LAND'}
            </div>
            {/* Floating tilting skateboard */}
            <svg
              viewBox="0 0 180 48"
              className={`absolute anim-float drop-shadow-xl ${
                scaleLg ? 'w-56 sm:w-80' : 'w-32 sm:w-36'
              }`}
              aria-hidden="true"
            >
              <rect x="6" y="14" width="168" height="14" rx="7" fill="#0A0A0C" />
              <rect x="16" y="16" width="148" height="4" rx="2" fill="#FFFFFF" opacity="0.22" />
              <circle cx="44" cy="34" r="7" fill="#FFFFFF" stroke="#0A0A0C" strokeWidth="3" />
              <circle cx="136" cy="34" r="7" fill="#FFFFFF" stroke="#0A0A0C" strokeWidth="3" />
              <rect x="40" y="25" width="8" height="6" fill="#52525B" />
              <rect x="132" y="25" width="8" height="6" fill="#52525B" />
            </svg>
          </div>

          <div className="flex items-center justify-between text-[10px] font-semibold">
            <span className="truncate">{sub || 'Street geometry, zero drag.'}</span>
            <span className="font-mono shrink-0 ml-2">→</span>
          </div>
        </div>
      );

    // 4. Proper bread, every Friday (#38BDF8 sky blue + popping chrome toaster)
    case 'proper-bread':
      return (
        <div
          className="relative w-full h-full overflow-hidden flex items-center justify-between px-5 py-4 select-none"
          style={{backgroundColor: '#38BDF8', color: '#082F49'}}
        >
          <div className="flex flex-col justify-between h-full max-w-[58%] z-10">
            <span className="font-mono text-[9px] font-semibold tracking-wider text-sky-950/70">
              SOURDOUGH DROP
            </span>
            <div className="space-y-1">
              <div
                className={`font-bold tracking-[-0.03em] leading-[1.02] ${
                  scaleLg ? 'text-4xl sm:text-5xl' : 'text-xl sm:text-[22px]'
                }`}
                style={{fontFamily: 'Georgia, Cambria, serif'}}
              >
                {head || (
                  <>
                    Proper bread,
                    <br />
                    <span className="italic font-normal">every Friday.</span>
                  </>
                )}
              </div>
              {scaleLg && sub && (
                <p className="text-xs sm:text-sm text-sky-950/80 pt-1 max-w-xs">{sub}</p>
              )}
            </div>
            <span className="text-[10px] font-semibold text-sky-950/80">
              Small batch · 07:00 AM
            </span>
          </div>

          {/* Popping chrome toaster */}
          {interactive ? (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setToastPopped((p) => !p);
              }}
              aria-label="Pop toaster slice"
              className="relative shrink-0 cursor-pointer focus-visible:outline-none"
            >
            <svg
              viewBox="0 0 110 116"
              className={scaleLg ? 'w-36 h-40 sm:w-44 sm:h-48' : 'w-20 h-22 sm:w-22 sm:h-24'}
              aria-hidden="true"
            >
              {/* Toast slice popping up */}
              <g
                className={toastPopped ? '' : 'anim-toast'}
                style={
                  toastPopped
                    ? {transform: 'translateY(-16px)', transition: 'transform 220ms cubic-bezier(0.16,1,0.3,1)'}
                    : undefined
                }
              >
                <path
                  d="M28 54 V36 C28 24, 82 24, 82 36 V54 Z"
                  fill="#D97706"
                  stroke="#78350F"
                  strokeWidth="3"
                />
                <path
                  d="M34 52 V38 C34 30, 76 30, 76 38 V52 Z"
                  fill="#FDE68A"
                />
              </g>
              {/* Chrome toaster body */}
              <rect x="14" y="52" width="82" height="50" rx="14" fill="#F1F5F9" stroke="#082F49" strokeWidth="3.5" />
              <rect x="24" y="62" width="16" height="28" rx="6" fill="#FFFFFF" opacity="0.85" />
              <rect x="96" y="72" width="8" height="10" rx="3" fill="#082F49" />
              <rect x="24" y="102" width="14" height="6" rx="3" fill="#082F49" />
              <rect x="72" y="102" width="14" height="6" rx="3" fill="#082F49" />
            </svg>
            </button>
          ) : (
            <div className="relative shrink-0 pointer-events-none">
              <svg
                viewBox="0 0 110 116"
                className="w-20 h-22 sm:w-22 sm:h-24"
                aria-hidden="true"
              >
                <g className="anim-toast">
                  <path
                    d="M28 54 V36 C28 24, 82 24, 82 36 V54 Z"
                    fill="#D97706"
                    stroke="#78350F"
                    strokeWidth="3"
                  />
                  <path
                    d="M34 52 V38 C34 30, 76 30, 76 38 V52 Z"
                    fill="#FDE68A"
                  />
                </g>
                <rect x="14" y="52" width="82" height="50" rx="14" fill="#F1F5F9" stroke="#082F49" strokeWidth="3.5" />
                <rect x="24" y="62" width="16" height="28" rx="6" fill="#FFFFFF" opacity="0.85" />
                <rect x="96" y="72" width="8" height="10" rx="3" fill="#082F49" />
                <rect x="24" y="102" width="14" height="6" rx="3" fill="#082F49" />
                <rect x="72" y="102" width="14" height="6" rx="3" fill="#082F49" />
              </svg>
            </div>
          )}
        </div>
      );

    // 5. Knot climbing rope hero (#3B82F6 + swaying climbing rope vector)
    case 'knot-rope':
      return (
        <div
          className="relative w-full h-full overflow-hidden flex flex-col justify-between p-5 select-none"
          style={{backgroundColor: '#3B82F6', color: '#FFFFFF'}}
        >
          <svg
            viewBox="0 0 120 180"
            className={`absolute right-4 -top-2 h-[112%] pointer-events-none anim-rope ${
              scaleLg ? 'w-32 sm:w-40' : 'w-20'
            }`}
            aria-hidden="true"
          >
            <path
              d="M60 0 C 60 40, 86 58, 60 88 C 34 118, 84 128, 60 162"
              fill="none"
              stroke="#FACC15"
              strokeWidth="9"
              strokeLinecap="round"
            />
            <path
              d="M46 88 C 46 72, 74 72, 74 88 C 74 104, 46 104, 46 88"
              fill="none"
              stroke="#FEF08A"
              strokeWidth="3"
              opacity="0.7"
            />
          </svg>

          <div className="font-mono text-[9px] font-semibold tracking-wider text-blue-100/90 z-10">
            FREE THIS MONTH
          </div>

          <div className="relative z-10 max-w-[68%] space-y-1.5">
            <div
              className={`font-display font-extrabold tracking-[-0.045em] leading-[0.94] ${
                scaleLg ? 'text-4xl sm:text-6xl' : 'text-2xl sm:text-[26px]'
              }`}
            >
              {head || (
                <>
                  Knot.
                  <br />
                  Hold fast.
                </>
              )}
            </div>
            <p className={`${scaleLg ? 'text-xs sm:text-sm' : 'text-[10px]'} text-blue-100/90 line-clamp-2`}>
              {sub || 'Rated climbing gear for vertical routes.'}
            </p>
          </div>

          <div className="font-mono text-[9px] text-blue-100/80 z-10">
            10.2 MM · UIAA
          </div>
        </div>
      );

    // 6. Warm lamp studio (#09090B + #F59E0B glowing amber orb + serif/sans split)
    case 'warm-lamp':
      return (
        <div
          className="relative w-full h-full overflow-hidden flex flex-col justify-between p-5 select-none"
          style={{backgroundColor: '#09090B', color: '#FAFAFA'}}
        >
          <div
            aria-hidden="true"
            className="absolute -right-8 -top-8 w-44 h-44 rounded-full blur-2xl anim-orb pointer-events-none"
            style={{background: 'radial-gradient(circle, #F59E0B 0%, rgba(194,109,68,0.45) 45%, transparent 72%)'}}
          />
          <div
            aria-hidden="true"
            className="absolute right-7 top-6 w-14 h-14 rounded-full anim-orb pointer-events-none"
            style={{background: 'radial-gradient(circle, #FEF3C7 0%, #F59E0B 58%, transparent 76%)'}}
          />

          <div className="font-mono text-[9px] tracking-wider text-amber-300/80 z-10">
            ATELIER LAMP
          </div>

          <div className="relative z-10 space-y-1">
            <div
              className={`tracking-[-0.03em] leading-[1.02] ${
                scaleLg ? 'text-4xl sm:text-6xl' : 'text-2xl sm:text-[26px]'
              }`}
              style={{fontFamily: 'Georgia, Cambria, serif'}}
            >
              {head || (
                <>
                  Warm <span className="italic text-[#FBBF24]">light</span>,
                  <br />
                  <span className="font-display font-semibold not-italic">calm rooms.</span>
                </>
              )}
            </div>
            {scaleLg && sub && (
              <p className="text-xs sm:text-sm text-zinc-400 pt-1 max-w-md">{sub}</p>
            )}
          </div>

          <div className="flex items-center justify-between text-[9px] font-mono text-zinc-500 z-10">
            <span>2700K DIMMABLE</span>
            <span className="text-[#F59E0B]">EXPLORE →</span>
          </div>
        </div>
      );

    // 7. Raw honey comb (#FBBF24 + pulsing geometric honeycomb SVG)
    case 'raw-honey':
      return (
        <div
          className="relative w-full h-full overflow-hidden flex flex-col justify-between p-5 select-none"
          style={{backgroundColor: '#FBBF24', color: '#1C1917'}}
        >
          <svg
            viewBox="0 0 220 140"
            className="absolute inset-0 w-full h-full pointer-events-none anim-hex"
            aria-hidden="true"
          >
            <g fill="none" stroke="#92400E" strokeWidth="1.8">
              {[
                [150, 26], [186, 26], [132, 58], [168, 58], [204, 58],
                [150, 90], [186, 90], [168, 122],
              ].map(([cx, cy], idx) => (
                <polygon
                  key={idx}
                  points={`${cx},${cy - 18} ${cx + 16},${cy - 9} ${cx + 16},${cy + 9} ${cx},${cy + 18} ${cx - 16},${cy + 9} ${cx - 16},${cy - 9}`}
                />
              ))}
            </g>
          </svg>

          <span className="relative z-10 font-mono text-[9px] font-semibold text-amber-950/75">
            SINGLE APIARY
          </span>

          <div className="relative z-10 space-y-1 max-w-[74%]">
            <div
              className={`font-bold tracking-[-0.03em] leading-[0.98] ${
                scaleLg ? 'text-4xl sm:text-6xl' : 'text-2xl sm:text-[26px]'
              }`}
              style={{fontFamily: 'Georgia, Cambria, serif'}}
            >
              {head || (
                <>
                  Raw honey,
                  <br />
                  unfiltered.
                </>
              )}
            </div>
            {scaleLg && sub && (
              <p className="text-xs sm:text-sm text-amber-950/80 pt-1">{sub}</p>
            )}
          </div>

          <span className="relative z-10 font-mono text-[9px] font-semibold text-amber-950/80">
            HARVEST 2026
          </span>
        </div>
      );

    // 8. Automate every step (#1D4ED8 royal blue + animated dotted flow-lines)
    case 'automate-step':
      return (
        <div
          className="relative w-full h-full overflow-hidden flex flex-col justify-between p-5 select-none"
          style={{backgroundColor: '#1D4ED8', color: '#FFFFFF'}}
        >
          <div className="flex items-center justify-between font-mono text-[9px] text-blue-100/80">
            <span>FLOW ENGINE</span>
            <span>3 STEPS</span>
          </div>

          <div
            className={`font-display font-extrabold tracking-[-0.045em] leading-[0.96] ${
              scaleLg ? 'text-4xl sm:text-6xl' : 'text-[22px] sm:text-[26px]'
            }`}
          >
            {head || (
              <>
                Automate
                <br />
                every step.
              </>
            )}
          </div>

          {/* Animated dotted workflow line */}
          <div className="space-y-2">
            <div className="relative flex items-center justify-between">
              <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[2px] overflow-hidden">
                <div
                  className="w-[180%] h-full -ml-[36px] anim-flow"
                  style={{
                    backgroundImage: 'repeating-linear-gradient(90deg, #FACC15 0 10px, transparent 10px 18px)',
                  }}
                />
              </div>
              {['Trigger', 'Build', 'Ship'].map((label, i) => (
                <div
                  key={label}
                  className="relative z-10 px-2 py-0.5 rounded bg-[#0A0A0C] border border-white/20 font-mono text-[8px] sm:text-[9px] font-semibold"
                >
                  {i + 1}. {label}
                </div>
              ))}
            </div>
            {scaleLg && sub && (
              <p className="text-xs sm:text-sm text-blue-100/85 max-w-md">{sub}</p>
            )}
          </div>
        </div>
      );

    // 9. Drip streetwear editorial (#DC2626 + white bold oversized DRIP)
    case 'drip-streetwear':
      return (
        <div
          className="relative w-full h-full overflow-hidden flex flex-col justify-between p-4 select-none"
          style={{backgroundColor: '#DC2626', color: '#FFFFFF'}}
        >
          {/* Glossy inner editorial frame */}
          <div className="w-full h-full rounded-xl border border-white/35 bg-gradient-to-br from-white/14 via-transparent to-black/25 p-4 flex flex-col justify-between">
            <div className="flex items-center justify-between font-mono text-[9px] text-white/85">
              <span>EDITION 04</span>
              <span>LIMITED</span>
            </div>

            <div
              className={`font-display font-extrabold tracking-[-0.06em] leading-[0.86] text-center ${
                scaleLg ? 'text-7xl sm:text-9xl' : 'text-[54px] sm:text-[62px]'
              }`}
            >
              {head ? head.slice(0, 6).toUpperCase() : 'DRIP'}
            </div>

            <div className="flex items-center justify-between text-[10px] font-semibold">
              <span className="truncate">{sub || 'Heavyweight drop · No restock.'}</span>
              <span className="font-mono shrink-0 ml-2">→</span>
            </div>
          </div>
        </div>
      );

    // 10. Pressed citrus (#F97316 bright orange + floating glass circle + italic accent)
    case 'pressed-citrus':
      return (
        <div
          className="relative w-full h-full overflow-hidden flex flex-col justify-between p-5 select-none"
          style={{backgroundColor: '#F97316', color: '#FFFFFF'}}
        >
          {/* Floating glass circle */}
          <div
            aria-hidden="true"
            className="absolute right-4 top-1/2 -translate-y-1/2 w-24 h-24 sm:w-28 sm:h-28 rounded-full border border-white/45 bg-white/18 backdrop-blur-sm anim-float pointer-events-none"
          />

          <span className="relative z-10 font-mono text-[9px] font-semibold text-orange-100">
            COLD PRESSED
          </span>

          <div className="relative z-10 space-y-0.5">
            <div
              className={`font-display font-extrabold tracking-[-0.045em] leading-[0.94] ${
                scaleLg ? 'text-4xl sm:text-6xl' : 'text-2xl sm:text-[28px]'
              }`}
            >
              {head || 'Pressed'}
            </div>
            <div
              className={`italic leading-[1.05] text-orange-950 ${
                scaleLg ? 'text-3xl sm:text-5xl' : 'text-xl sm:text-[23px]'
              }`}
              style={{fontFamily: 'Georgia, Cambria, serif'}}
            >
              {sub ? sub.slice(0, 26) : 'this morning.'}
            </div>
          </div>

          <span className="relative z-10 font-mono text-[9px] font-semibold text-white/90">
            VALENCIA · 100%
          </span>
        </div>
      );

    // 11. Web 3D Shader Stage (#0F172A + #22D3EE rotating wireframe sphere + HUD chips)
    case 'web3d-shader-stage':
      return (
        <div
          className="relative w-full h-full overflow-hidden flex flex-col justify-between p-5 select-none"
          style={{backgroundColor: '#0F172A', color: '#F8FAFC'}}
        >
          {/* Rotating wireframe globe */}
          <svg
            viewBox="0 0 180 180"
            className={`absolute right-1 top-1/2 -translate-y-1/2 pointer-events-none anim-spin-slow ${
              scaleLg ? 'w-56 h-56 sm:w-72 sm:h-72' : 'w-32 h-32'
            }`}
            aria-hidden="true"
          >
            <g fill="none" stroke="#22D3EE" strokeWidth="1.2" opacity="0.82">
              <circle cx="90" cy="90" r="64" />
              <ellipse cx="90" cy="90" rx="64" ry="24" />
              <ellipse cx="90" cy="90" rx="24" ry="64" />
              <ellipse cx="90" cy="90" rx="48" ry="64" stroke="#38BDF8" opacity="0.55" />
              <line x1="26" y1="90" x2="154" y2="90" opacity="0.45" />
              <line x1="90" y1="26" x2="90" y2="154" opacity="0.45" />
            </g>
            <circle cx="90" cy="90" r="5" fill="#22D3EE" />
          </svg>

          <div className="relative z-10 flex items-center justify-between font-mono text-[9px] text-cyan-300">
            <span>SHADER STAGE</span>
            <span className="tabular-nums">60 FPS</span>
          </div>

          <div className="relative z-10 max-w-[66%] space-y-1">
            <div
              className={`font-display font-bold tracking-[-0.04em] leading-[0.98] ${
                scaleLg ? 'text-4xl sm:text-5xl' : 'text-xl sm:text-[23px]'
              }`}
            >
              {head || 'Web 3D Stage'}
            </div>
            <p className={`${scaleLg ? 'text-xs sm:text-sm' : 'text-[10px]'} text-slate-300 line-clamp-2`}>
              {sub || 'Wireframe spheres, depth shaders & smooth orbit.'}
            </p>
          </div>

          <div className="relative z-10 flex items-center gap-2 font-mono text-[8px] text-cyan-200/85">
            <span className="px-2 py-0.5 rounded bg-slate-800/90 border border-cyan-400/30">GLSL</span>
            <span className="px-2 py-0.5 rounded bg-slate-800/90 border border-slate-700">THREE.JS</span>
          </div>
        </div>
      );

    // 12. Game HUD Arcade (#111827 + #10B981 pixel grid + score + animated health bar)
    case 'game-hud-arcade':
      return (
        <div
          className="relative w-full h-full overflow-hidden flex flex-col justify-between p-4 select-none"
          style={{backgroundColor: '#111827', color: '#F9FAFB'}}
        >
          {/* Top HUD score & health bar */}
          <div className="flex items-center justify-between gap-3 font-mono text-[9px]">
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-[#10B981] font-bold">HP</span>
              <div className="w-20 sm:w-28 h-2 rounded-sm bg-gray-800 overflow-hidden border border-gray-700">
                <div className="h-full w-4/5 bg-[#10B981] anim-tape" />
              </div>
            </div>
            <span className="tabular-nums text-amber-300 font-semibold">SCORE 04,820</span>
          </div>

          {/* Center pixel grid viewport */}
          <div className="flex items-center justify-between gap-4 my-auto">
            <div className="space-y-1 max-w-[58%]">
              <div
                className={`font-mono font-bold tracking-tight leading-none text-[#10B981] ${
                  scaleLg ? 'text-3xl sm:text-5xl' : 'text-xl sm:text-[22px]'
                }`}
              >
                {head ? head.slice(0, 12).toUpperCase() : 'STAGE 01'}
              </div>
              <p className={`${scaleLg ? 'text-xs sm:text-sm' : 'text-[10px]'} text-gray-400 line-clamp-2`}>
                {sub || 'Pixel grid HUD with deterministic game loop.'}
              </p>
            </div>

            <div className={`grid grid-cols-5 gap-1 shrink-0 ${scaleLg ? 'w-36 sm:w-44' : 'w-20'}`}>
              {[0,1,0,1,0, 1,1,1,1,1, 1,2,1,2,1, 1,1,1,1,1, 0,1,0,1,0].map((v, i) => (
                <div
                  key={i}
                  className="aspect-square rounded-[2px]"
                  style={{
                    backgroundColor:
                      v === 2 ? '#FACC15' : v === 1 ? '#10B981' : 'rgba(255,255,255,0.06)',
                  }}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between font-mono text-[8px] text-gray-400 border-t border-gray-800 pt-2">
            <span>WASD MOVE</span>
            <span className="text-[#10B981]">READY</span>
          </div>
        </div>
      );
  }
}
