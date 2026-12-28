import {ShowcaseItem} from '../types/repo';

interface VividCardPopSubjectProps {
  item: ShowcaseItem;
}

/**
 * Layer 2 (Foreground Cutout / Pop Subject) rendered outside the clipped card frame
 * so subjects physically break past the top/bottom border on hover at translateZ(44px) scale(1.06).
 * Automatically uses `item.layers.fg` when a Nano Banana 3 transparent RGBA cutout is supplied.
 */
export function VividCardPopSubject({item}: VividCardPopSubjectProps) {
  if (item.layers?.fg) {
    return (
      <img
        src={item.layers.fg}
        alt=""
        aria-hidden="true"
        className="w-full h-full object-contain pointer-events-none select-none"
      />
    );
  }

  switch (item.archetype) {
    // Padlock dial breaking top-right edge
    case 'padlock-shop':
      return (
        <div className="relative w-full h-full">
          <div className="absolute -top-6 -right-3 w-16 h-20 rotate-[8deg]">
            <svg viewBox="0 0 80 100" className="w-full h-full" aria-hidden="true">
              <path
                d="M22 44 V26 C22 12, 58 12, 58 26 V44"
                fill="none"
                stroke="#0A0A0C"
                strokeWidth="9"
                strokeLinecap="round"
              />
              <rect x="8" y="38" width="64" height="54" rx="14" fill="#0A0A0C" stroke="#FACC15" strokeWidth="2.5" />
              <rect x="18" y="54" width="44" height="22" rx="5" fill="#FACC15" />
              <text
                x="40"
                y="69"
                textAnchor="middle"
                fill="#0A0A0C"
                fontSize="11"
                fontWeight="800"
                fontFamily="JetBrains Mono, monospace"
              >
                POP
              </text>
            </svg>
          </div>
          <span className="absolute -bottom-3 left-4 inline-flex items-center px-2.5 py-1 rounded-full bg-[#0A0A0C] text-[#FACC15] border border-[#FACC15]/50 font-mono text-[10px] font-bold tracking-wide">
            INTERACTIVE DIAL
          </span>
        </div>
      );

    // Measuring tape tab breaking bottom-right edge
    case 'kitchens-measure':
      return (
        <div className="relative w-full h-full">
          <div className="absolute -bottom-4 -right-2 px-3 py-1.5 rounded-lg bg-[#F97316] text-white border border-[#FACC15] font-mono text-[10px] font-bold flex items-center gap-1.5 -rotate-3">
            <span className="inline-block w-2 h-2 rounded-full bg-[#FACC15]" />
            <span>2400 mm</span>
          </div>
        </div>
      );

    // Floating angled mini skateboard deck breaking top edge
    case 'kickflip-land':
      return (
        <div className="relative w-full h-full">
          <div className="absolute -top-5 right-3 w-24 h-10 -rotate-12">
            <svg viewBox="0 0 120 44" className="w-full h-full" aria-hidden="true">
              <rect x="6" y="10" width="108" height="24" rx="12" fill="#0033FF" stroke="#FFFFFF" strokeWidth="2.5" />
              <circle cx="30" cy="22" r="5" fill="#FFE500" />
              <circle cx="90" cy="22" r="5" fill="#FFE500" />
              <line x1="44" y1="22" x2="76" y2="22" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
            </svg>
          </div>
        </div>
      );

    // Golden toast slice popping up out of top edge
    case 'proper-bread':
      return (
        <div className="relative w-full h-full">
          <div className="absolute -top-7 right-6 w-14 h-14 rotate-6">
            <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
              <path
                d="M12 50 V26 C12 10, 52 10, 52 26 V50 Z"
                fill="#D97706"
                stroke="#78350F"
                strokeWidth="3.5"
              />
              <path
                d="M18 46 V28 C18 18, 46 18, 46 28 V46 Z"
                fill="#FDE68A"
              />
              <circle cx="28" cy="30" r="2" fill="#B45309" opacity="0.5" />
              <circle cx="37" cy="36" r="1.5" fill="#B45309" opacity="0.45" />
            </svg>
          </div>
        </div>
      );

    // Rope carabiner tag breaking top-right
    case 'knot-rope':
      return (
        <div className="relative w-full h-full">
          <span className="absolute -top-3.5 right-4 inline-flex items-center px-2.5 py-1 rounded-full bg-[#FACC15] text-[#0A0A0C] border border-white font-mono text-[10px] font-bold rotate-3">
            FREE DROP
          </span>
        </div>
      );

    // Warm glowing lamp bulb halo breaking top-right
    case 'warm-lamp':
      return (
        <div className="relative w-full h-full">
          <div className="absolute -top-5 right-6 w-12 h-12 rounded-full bg-[radial-gradient(circle,rgba(253,224,71,0.95)_0%,rgba(245,158,11,0.55)_42%,transparent_72%)] border border-amber-300/40" />
          <span className="absolute -bottom-3 right-4 inline-flex items-center px-2.5 py-1 rounded-full bg-[#141418] text-amber-300 border border-amber-500/40 font-mono text-[10px] font-semibold">
            2700K WARM
          </span>
        </div>
      );

    // Hexagonal honey emblem breaking bottom-right edge
    case 'raw-honey':
      return (
        <div className="relative w-full h-full">
          <div className="absolute -bottom-4 right-5 w-11 h-11 rotate-12">
            <svg viewBox="0 0 60 60" className="w-full h-full" aria-hidden="true">
              <polygon
                points="30,4 54,17 54,43 30,56 6,43 6,17"
                fill="#1C1917"
                stroke="#FDE047"
                strokeWidth="3"
              />
              <polygon
                points="30,15 44,23 44,37 30,45 16,37 16,23"
                fill="#F59E0B"
              />
            </svg>
          </div>
        </div>
      );

    // Floating workflow node chip breaking bottom edge
    case 'automate-step':
      return (
        <div className="relative w-full h-full">
          <span className="absolute -bottom-3.5 left-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0A0A0C] text-white border border-sky-400/60 font-mono text-[10px] font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FACC15]" />
            <span>3-NODE FLOW</span>
          </span>
        </div>
      );

    // Bold drop tag breaking top-right
    case 'drip-streetwear':
      return (
        <div className="relative w-full h-full">
          <span className="absolute -top-3.5 right-4 inline-flex items-center px-2.5 py-1 rounded-md bg-white text-[#DC2626] border border-[#DC2626] font-display text-[11px] font-extrabold tracking-tight -rotate-3">
            S04
          </span>
        </div>
      );

    // Floating citrus ring breaking top-right
    case 'pressed-citrus':
      return (
        <div className="relative w-full h-full">
          <div className="absolute -top-5 -right-2 w-14 h-14">
            <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
              <circle cx="32" cy="32" r="28" fill="#FFF7ED" stroke="#EA580C" strokeWidth="3" />
              <circle cx="32" cy="32" r="21" fill="#FB923C" />
              <line x1="32" y1="11" x2="32" y2="53" stroke="#FFF7ED" strokeWidth="2.5" />
              <line x1="11" y1="32" x2="53" y2="32" stroke="#FFF7ED" strokeWidth="2.5" />
              <line x1="17" y1="17" x2="47" y2="47" stroke="#FFF7ED" strokeWidth="2" />
              <line x1="47" y1="17" x2="17" y2="47" stroke="#FFF7ED" strokeWidth="2" />
            </svg>
          </div>
        </div>
      );

    // Orbiting 3D cyan ring breaking top-right edge
    case 'web3d-shader-stage':
      return (
        <div className="relative w-full h-full">
          <div className="absolute -top-6 -right-3 w-18 h-18">
            <svg viewBox="0 0 90 90" className="w-full h-full" aria-hidden="true">
              <ellipse
                cx="45"
                cy="45"
                rx="38"
                ry="16"
                transform="rotate(-24 45 45)"
                fill="none"
                stroke="#22D3EE"
                strokeWidth="3"
              />
              <circle cx="45" cy="45" r="16" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
              <circle cx="76" cy="31" r="4" fill="#22D3EE" />
            </svg>
          </div>
          <span className="absolute -bottom-3 right-4 inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#0F172A] text-cyan-300 border border-cyan-400/50 font-mono text-[10px] font-semibold">
            60 FPS GLSL
          </span>
        </div>
      );

    // Pixel arcade HUD chip breaking top-right edge
    case 'game-hud-arcade':
      return (
        <div className="relative w-full h-full">
          <span className="absolute -top-3.5 right-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#111827] text-[#10B981] border border-[#10B981]/60 font-mono text-[10px] font-bold">
            <span className="w-2 h-2 rounded-[1px] bg-[#FACC15]" />
            <span>+100 XP</span>
          </span>
        </div>
      );

    // Curated library items: floating crisp accent token chip breaking bottom-right edge
    default: {
      const accent = item.repoRef.tokens.accent;
      const chipLabel =
        item.category === 'Web 3D'
          ? '3D KIT'
          : item.category === 'Camera & Light'
            ? 'CINEMA'
            : item.category === 'Game Dev'
              ? 'GAME KIT'
              : item.category === 'Animation & Motion'
                ? 'MOTION'
                : 'TOKENS';
      return (
        <div className="relative w-full h-full">
          <span
            className="absolute -bottom-3 right-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0A0A0C] text-[#FAFAFA] border font-mono text-[10px] font-semibold"
            style={{borderColor: accent}}
          >
            <span
              className="w-2 h-2 rounded-full"
              style={{backgroundColor: accent}}
            />
            <span>{chipLabel}</span>
          </span>
        </div>
      );
    }
  }
}
