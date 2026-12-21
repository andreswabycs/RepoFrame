import {CatalogRepo, ProductNarrative} from '../types/repo';

interface LiveMiniPreviewProps {
  repo: CatalogRepo;
  large?: boolean;
  narrative?: ProductNarrative;
  compactBackdrop?: boolean;
}

/**
 * Renders a real scaled miniature React/CSS micro-UI preview directly from
 * each repository's color tokens, layout motif, category, and optional live
 * narrative slots (updated in real time inside the Preview & Remix Modal).
 */
export function LiveMiniPreview({
  repo,
  large = false,
  narrative,
  compactBackdrop = false,
}: LiveMiniPreviewProps) {
  const {tokens, motif, category, eyebrow, displayWord} = repo;

  const brandLabel = narrative?.productName?.trim() || repo.owner;
  const heroTitle = narrative?.productName?.trim()
    ? large
      ? narrative.productName.trim()
      : displayWord
    : displayWord;
  const heroSubline = narrative?.narrativeArc?.trim() && large
    ? narrative.narrativeArc.trim()
    : repo.reworkableFor;

  const displayFont =
    tokens.fontStyle === 'Mono'
      ? '"JetBrains Mono", ui-monospace, monospace'
      : tokens.fontStyle === 'Serif'
        ? 'Georgia, Cambria, "Times New Roman", serif'
        : '"Plus Jakarta Sans", system-ui, sans-serif';

  const titleSize = large
    ? 'text-2xl sm:text-4xl font-bold tracking-[-0.035em] leading-[1.05]'
    : 'text-lg sm:text-[22px] font-bold tracking-[-0.03em] leading-[1.08]';

  // Common miniature browser/app navbar chrome (hidden on ultra-compact backdrop tiles)
  const renderMiniNav = (rightLabel?: string) => (
    <div
      className={`flex items-center justify-between gap-2 ${large ? 'px-4 py-2.5' : 'px-3 py-2'} border-b shrink-0`}
      style={{
        borderColor: tokens.border,
        backgroundColor: tokens.surface,
      }}
    >
      <div className="flex items-center gap-1.5 min-w-0">
        <span
          className="w-2 h-2 rounded-full shrink-0"
          style={{backgroundColor: tokens.accent}}
        />
        <span
          className={`${large ? 'text-[11px]' : 'text-[9px]'} font-semibold truncate`}
          style={{color: tokens.text}}
        >
          {brandLabel}
        </span>
      </div>

      <div className="hidden sm:flex items-center gap-2 opacity-60">
        <span className="w-5 h-1 rounded-full" style={{backgroundColor: tokens.muted}} />
        <span className="w-6 h-1 rounded-full" style={{backgroundColor: tokens.muted}} />
        <span className="w-4 h-1 rounded-full" style={{backgroundColor: tokens.muted}} />
      </div>

      <span
        className={`${large ? 'px-2.5 py-0.5 text-[10px]' : 'px-1.5 py-0.5 text-[8px]'} rounded-full font-semibold whitespace-nowrap shrink-0`}
        style={{
          backgroundColor: tokens.accent,
          color: tokens.accentContrast,
        }}
      >
        {rightLabel ?? (large ? 'Launch' : 'Open')}
      </span>
    </div>
  );

  // -------------------------------------------------------------------------
  // ARCHETYPE 1: Web 3D & Shaders (perspective grid, glowing mesh, HUD rings)
  // -------------------------------------------------------------------------
  if (
    category === 'Web 3D & Shaders' ||
    motif === 'wireframe' ||
    motif === 'shader' ||
    motif === 'orbit'
  ) {
    return (
      <div
        className="relative w-full h-full flex flex-col overflow-hidden select-none"
        style={{
          backgroundColor: tokens.bg,
          color: tokens.text,
          fontFamily: displayFont,
        }}
      >
        {/* Radial shader ambient mesh */}
        <div
          className="absolute -right-8 -top-8 w-44 h-44 rounded-full blur-2xl opacity-55 pointer-events-none"
          style={{backgroundColor: tokens.accent}}
        />
        <div
          className="absolute -left-10 bottom-0 w-40 h-40 rounded-full blur-2xl opacity-35 pointer-events-none"
          style={{backgroundColor: tokens.accentAlt}}
        />

        {/* Perspective 3D grid floor */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[52%] pointer-events-none opacity-35"
          style={{
            backgroundImage: `linear-gradient(to right, ${tokens.accent} 1px, transparent 1px), linear-gradient(to bottom, ${tokens.accent} 1px, transparent 1px)`,
            backgroundSize: large ? '28px 20px' : '20px 14px',
            transform: 'perspective(180px) rotateX(62deg)',
            transformOrigin: 'bottom center',
            maskImage: 'linear-gradient(to top, rgba(0,0,0,0.9), transparent)',
            WebkitMaskImage:
              'linear-gradient(to top, rgba(0,0,0,0.9), transparent)',
          }}
        />

        {/* Floating geometric wireframe SVG */}
        <svg
          viewBox="0 0 240 140"
          className="absolute right-1 top-1/2 -translate-y-1/2 w-[56%] h-[82%] pointer-events-none"
          aria-hidden="true"
        >
          <g fill="none" stroke={tokens.accent} strokeWidth="0.9" opacity="0.85">
            <circle cx="135" cy="70" r="46" strokeDasharray="3 4" opacity="0.45" />
            <ellipse
              cx="135"
              cy="70"
              rx="52"
              ry="18"
              stroke={tokens.accentAlt}
              opacity="0.7"
            />
            <polygon points="135,24 176,56 176,94 135,118 94,94 94,56" />
            <line x1="135" y1="24" x2="135" y2="118" opacity="0.5" />
            <line x1="94" y1="56" x2="135" y2="76" opacity="0.55" />
            <line x1="176" y1="56" x2="135" y2="76" opacity="0.55" />
            <circle cx="135" cy="70" r="7" fill={tokens.accent} opacity="0.9" />
          </g>
        </svg>

        {!compactBackdrop && renderMiniNav('WebGL')}

        {/* Foreground Glassmorphic HUD Content */}
        <div
          className={`relative z-10 flex-1 flex flex-col justify-between ${large ? 'p-5' : 'p-3'}`}
        >
          <div className="flex items-center justify-between gap-2">
            <span
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-mono text-[8px] border backdrop-blur-md"
              style={{
                backgroundColor: `${tokens.surface}cc`,
                borderColor: tokens.border,
                color: tokens.muted,
              }}
            >
              <span>{eyebrow}</span>
            </span>
          </div>

          <div className="max-w-[68%] space-y-1">
            <div className={titleSize}>{heroTitle}</div>
            <p
              className={`${large ? 'text-xs line-clamp-2' : 'text-[9px] line-clamp-1'} opacity-80`}
              style={{color: tokens.muted, fontFamily: '"Inter", sans-serif'}}
            >
              {heroSubline}
            </p>
          </div>

          <div className="flex items-center gap-2 font-mono text-[8px]">
            <span
              className="px-2 py-0.5 rounded backdrop-blur-md border"
              style={{
                backgroundColor: `${tokens.surface}dd`,
                borderColor: tokens.border,
                color: tokens.accent,
              }}
            >
              {motif === 'shader' ? 'GLSL' : '60 FPS'}
            </span>
            <span
              className="px-2 py-0.5 rounded backdrop-blur-md border opacity-80"
              style={{
                backgroundColor: `${tokens.surface}cc`,
                borderColor: tokens.border,
                color: tokens.muted,
              }}
            >
              {tokens.radius}
            </span>
          </div>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // ARCHETYPE 2: Motion & Animation Studio (keyframes, easing curve, timeline)
  // -------------------------------------------------------------------------
  if (category === 'Animation & Motion' || motif === 'timeline' || motif === 'particles') {
    return (
      <div
        className="relative w-full h-full flex flex-col overflow-hidden select-none"
        style={{
          backgroundColor: tokens.bg,
          color: tokens.text,
          fontFamily: displayFont,
        }}
      >
        <div
          className="absolute right-4 top-8 w-28 h-28 rounded-full blur-2xl opacity-35 pointer-events-none"
          style={{backgroundColor: tokens.accent}}
        />
        {!compactBackdrop && renderMiniNav('Animate')}

        <div
          className={`relative z-10 flex-1 flex flex-col justify-between ${large ? 'p-5 gap-3' : 'p-3 gap-2'}`}
        >
          {/* Floating kinetic stage cards */}
          <div className="flex items-center justify-between gap-2 my-auto">
            <div className="space-y-1 min-w-0 flex-1">
              <div
                className="font-mono text-[8px] uppercase tracking-wider opacity-75 truncate"
                style={{color: tokens.accent}}
              >
                {eyebrow}
              </div>
              <div className={`${titleSize} truncate`}>{heroTitle}</div>
              <p
                className={`${large ? 'text-xs line-clamp-2' : 'text-[9px] line-clamp-1'} opacity-75`}
                style={{color: tokens.muted, fontFamily: '"Inter", sans-serif'}}
              >
                {heroSubline}
              </p>
            </div>

            {/* Easing curve mini card */}
            <div
              className={`${large ? 'w-32 h-20 p-2.5' : 'w-20 h-14 p-1.5'} rounded-lg border shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5`}
              style={{
                backgroundColor: tokens.surface,
                borderColor: tokens.border,
                borderRadius: tokens.radius,
              }}
            >
              <svg viewBox="0 0 80 44" className="w-full h-full" aria-hidden="true">
                <path
                  d="M6 38 C 28 38, 32 6, 74 6"
                  fill="none"
                  stroke={tokens.accent}
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <path
                  d="M6 38 L 74 6"
                  fill="none"
                  stroke={tokens.border}
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
                <circle cx="6" cy="38" r="3.5" fill={tokens.accentAlt} />
                <circle cx="74" cy="6" r="3.5" fill={tokens.accent} />
              </svg>
            </div>
          </div>

          {/* Timeline Scrubber Track */}
          <div
            className={`${large ? 'p-3' : 'p-2'} rounded-lg border space-y-1.5`}
            style={{
              backgroundColor: tokens.surface,
              borderColor: tokens.border,
            }}
          >
            <div className="flex items-center gap-2">
              <span className="font-mono text-[8px] w-7 opacity-65">0.0s</span>
              <div className="flex-1 h-1.5 rounded-full overflow-hidden flex items-center" style={{backgroundColor: tokens.border}}>
                <div className="h-full w-3/4 rounded-full" style={{backgroundColor: tokens.accent}} />
              </div>
              <span className="w-2 h-2 rotate-45 shrink-0" style={{backgroundColor: tokens.accentAlt}} />
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-[8px] w-7 opacity-65">0.4s</span>
              <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{backgroundColor: tokens.border}}>
                <div className="h-full w-1/2 ml-[16%] rounded-full opacity-75" style={{backgroundColor: tokens.accentAlt}} />
              </div>
              <span className="w-2 h-2 rotate-45 shrink-0 opacity-75" style={{backgroundColor: tokens.accent}} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // ARCHETYPE 3: Game Dev & MCPs (HUD viewport, pixel/audio/physics/terminal)
  // -------------------------------------------------------------------------
  if (category === 'Game Dev & MCPs') {
    return (
      <div
        className="relative w-full h-full flex flex-col overflow-hidden select-none"
        style={{
          backgroundColor: tokens.bg,
          color: tokens.text,
          fontFamily: displayFont,
        }}
      >
        {/* Subtle viewport grid */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-15 pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(to right, ${tokens.border} 1px, transparent 1px), linear-gradient(to bottom, ${tokens.border} 1px, transparent 1px)`,
            backgroundSize: '18px 18px',
          }}
        />

        {/* Mini Engine HUD Top Bar */}
        {!compactBackdrop && (
          <div
            className={`relative z-10 flex items-center justify-between gap-2 ${large ? 'px-4 py-2' : 'px-3 py-1.5'} border-b font-mono text-[8px]`}
            style={{borderColor: tokens.border, backgroundColor: `${tokens.surface}ee`}}
          >
            <div className="flex items-center gap-1.5 truncate">
              <span className="w-1.5 h-1.5 rounded-full" style={{backgroundColor: tokens.accent}} />
              <span className="truncate font-semibold">{brandLabel}</span>
            </div>
            <div className="flex items-center gap-2 shrink-0 opacity-80">
              <span>{motif === 'audio-wave' ? '48kHz' : 'VIEWPORT'}</span>
              <span style={{color: tokens.accent}}>60</span>
            </div>
          </div>
        )}

        <div
          className={`relative z-10 flex-1 flex flex-col justify-between ${large ? 'p-5 gap-3' : 'p-3 gap-2'}`}
        >
          <div className="flex items-center justify-between gap-3 my-auto">
            <div className="space-y-1 min-w-0 flex-1">
              <div
                className="font-mono text-[8px] tracking-wider opacity-75 truncate"
                style={{color: tokens.accent}}
              >
                {eyebrow}
              </div>
              <div className={`${titleSize} truncate`}>{heroTitle}</div>
              <p
                className={`${large ? 'text-xs line-clamp-2' : 'text-[9px] line-clamp-1'} opacity-75`}
                style={{color: tokens.muted, fontFamily: '"Inter", sans-serif'}}
              >
                {heroSubline}
              </p>
            </div>

            {motif === 'audio-wave' ? (
              <div className="flex items-end gap-1 h-12 w-20 shrink-0">
                {[30, 62, 42, 88, 95, 58, 44, 78, 52].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t-sm"
                    style={{
                      height: `${h}%`,
                      backgroundColor: i % 3 === 0 ? tokens.accentAlt : tokens.accent,
                    }}
                  />
                ))}
              </div>
            ) : motif === 'pixel' || motif === 'cozy-grid' ? (
              <div className={`grid grid-cols-5 gap-1 ${large ? 'w-20' : 'w-14'} shrink-0`}>
                {[1,0,1,0,1, 0,1,1,1,0, 1,1,2,1,1, 0,1,1,1,0].map((v, i) => (
                  <div
                    key={i}
                    className="aspect-square rounded-[2px]"
                    style={{
                      backgroundColor:
                        v === 2
                          ? tokens.accentAlt
                          : v === 1
                            ? tokens.accent
                            : `${tokens.border}80`,
                    }}
                  />
                ))}
              </div>
            ) : (
              <div
                className={`${large ? 'w-28 h-20 p-2.5' : 'w-18 h-12 p-1.5'} rounded-lg border shrink-0 flex flex-col justify-between font-mono text-[8px]`}
                style={{
                  backgroundColor: tokens.surface,
                  borderColor: tokens.border,
                }}
              >
                <div className="flex justify-between opacity-70">
                  <span>MCP</span>
                  <span style={{color: tokens.accent}}>OK</span>
                </div>
                <div className="h-1 rounded-full overflow-hidden" style={{backgroundColor: tokens.border}}>
                  <div className="h-full w-4/5 rounded-full" style={{backgroundColor: tokens.accent}} />
                </div>
                <div className="h-1 rounded-full overflow-hidden" style={{backgroundColor: tokens.border}}>
                  <div className="h-full w-1/2 rounded-full" style={{backgroundColor: tokens.accentAlt}} />
                </div>
              </div>
            )}
          </div>

          {/* Bottom command/status strip */}
          <div
            className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-md border font-mono text-[8px]"
            style={{
              backgroundColor: tokens.surface,
              borderColor: tokens.border,
            }}
          >
            <span className="truncate opacity-80">$ gridcraft remix {repo.id}</span>
            <span className="shrink-0 font-semibold" style={{color: tokens.accent}}>
              RUN ↗
            </span>
          </div>
        </div>
      </div>
    );
  }

  // -------------------------------------------------------------------------
  // ARCHETYPE 4: Design Systems & UI Galleries (full miniature landing page)
  // -------------------------------------------------------------------------
  return (
    <div
      className="relative w-full h-full flex flex-col overflow-hidden select-none"
      style={{
        backgroundColor: tokens.bg,
        color: tokens.text,
        fontFamily: displayFont,
      }}
    >
      {!compactBackdrop && renderMiniNav(large ? 'Get Started' : 'Start')}

      <div
        className={`relative z-10 flex-1 flex flex-col justify-between ${large ? 'p-5 gap-3' : 'p-3 gap-2'}`}
      >
        {motif === 'blueprint' || motif === 'arch-layers' ? (
          <>
            <div className="space-y-1">
              <div className="font-mono text-[8px] opacity-70" style={{color: tokens.accent}}>
                {eyebrow}
              </div>
              <div className={titleSize}>{heroTitle}</div>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {['Shell', 'Tokens', 'API'].map((layer, idx) => (
                <div
                  key={layer}
                  className={`${large ? 'p-2.5' : 'p-1.5'} rounded border font-mono text-[8px] flex flex-col gap-1`}
                  style={{
                    backgroundColor: idx === 1 ? tokens.accent : tokens.surface,
                    color: idx === 1 ? tokens.accentContrast : tokens.text,
                    borderColor: idx === 1 ? tokens.accent : tokens.border,
                    borderRadius: tokens.radius,
                  }}
                >
                  <span className="opacity-70">0{idx + 1}</span>
                  <span className="font-semibold truncate">{layer}</span>
                </div>
              ))}
            </div>
          </>
        ) : motif === 'swiss-grid' || motif === 'specimen' ? (
          <div className="flex-1 grid grid-cols-12 gap-2 items-end">
            <div className="col-span-8 space-y-1.5">
              <div className="font-mono text-[8px] tracking-wider opacity-65 truncate">
                {eyebrow}
              </div>
              <div className={titleSize}>{heroTitle}</div>
              <p
                className={`${large ? 'text-xs line-clamp-2' : 'text-[9px] line-clamp-1'} opacity-75`}
                style={{color: tokens.muted, fontFamily: '"Inter", sans-serif'}}
              >
                {heroSubline}
              </p>
            </div>
            <div className="col-span-4 flex flex-col gap-1.5 h-full justify-end">
              <div
                className={`${large ? 'h-16' : 'h-11'} rounded border`}
                style={{
                  backgroundColor: tokens.accent,
                  borderColor: tokens.accent,
                  borderRadius: tokens.radius,
                }}
              />
              <div
                className={`${large ? 'h-8' : 'h-5'} rounded border`}
                style={{
                  backgroundColor: tokens.surface,
                  borderColor: tokens.border,
                  borderRadius: tokens.radius,
                }}
              />
            </div>
          </div>
        ) : (
          <>
            {/* Classic high-craft mini SaaS / editorial hero shot */}
            <div className="space-y-1.5 my-auto">
              <div className="flex items-center gap-1.5">
                <span
                  className="px-1.5 py-0.5 rounded-full text-[7px] font-mono border"
                  style={{
                    borderColor: tokens.border,
                    backgroundColor: tokens.surface,
                    color: tokens.accent,
                  }}
                >
                  {eyebrow}
                </span>
              </div>
              <div className={titleSize}>{heroTitle}</div>
              <p
                className={`${large ? 'text-xs line-clamp-2 max-w-md' : 'text-[9px] line-clamp-1'} opacity-75`}
                style={{color: tokens.muted, fontFamily: '"Inter", sans-serif'}}
              >
                {heroSubline}
              </p>
              <div className="flex items-center gap-1.5 pt-0.5">
                <span
                  className={`${large ? 'px-3 py-1 text-[10px]' : 'px-2 py-0.5 text-[8px]'} rounded-full font-semibold`}
                  style={{
                    backgroundColor: tokens.accent,
                    color: tokens.accentContrast,
                  }}
                >
                  {large ? 'Explore →' : 'Try →'}
                </span>
                <span
                  className={`${large ? 'px-3 py-1 text-[10px]' : 'px-2 py-0.5 text-[8px]'} rounded-full border`}
                  style={{
                    borderColor: tokens.border,
                    color: tokens.muted,
                  }}
                >
                  Docs
                </span>
              </div>
            </div>

            {/* Bottom 3-column bento mini strip */}
            <div className="grid grid-cols-3 gap-1.5">
              {[tokens.accent, tokens.accentAlt, tokens.muted].map((bar, i) => (
                <div
                  key={i}
                  className={`${large ? 'p-2.5 space-y-1.5' : 'p-1.5 space-y-1'} border rounded`}
                  style={{
                    backgroundColor: tokens.surface,
                    borderColor: tokens.border,
                    borderRadius: tokens.radius,
                  }}
                >
                  <div className="h-1 w-5 rounded-full" style={{backgroundColor: bar}} />
                  <div
                    className="h-1 w-full rounded-full opacity-25"
                    style={{backgroundColor: tokens.text}}
                  />
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
