import {CatalogRepo} from '../types/repo';

interface TemplatePreviewTileProps {
  repo: CatalogRepo;
  large?: boolean;
}

/**
 * Renders a distinct, bold 16:10 visual preview tile styled uniquely with the
 * repository's exact color tokens and typographic/UI motif. Zero external images.
 */
export function TemplatePreviewTile({
  repo,
  large = false,
}: TemplatePreviewTileProps) {
  const {tokens, eyebrow, displayWord, motif} = repo;

  const fontStyle =
    tokens.fontStyle === 'Mono'
      ? 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace'
      : tokens.fontStyle === 'Serif'
        ? 'Georgia, Cambria, "Times New Roman", Times, serif'
        : 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

  const wordClass = large
    ? 'text-4xl sm:text-5xl font-bold tracking-tight leading-none'
    : 'text-2xl sm:text-3xl font-bold tracking-tight leading-none';

  return (
    <div
      className="relative w-full aspect-[16/10] overflow-hidden select-none"
      style={{
        backgroundColor: tokens.bg,
        color: tokens.text,
        fontFamily: fontStyle,
      }}
    >
      {/* 1. Bold Typographic Poster Motif */}
      {motif === 'poster' && (
        <div className="relative w-full h-full p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] font-mono tracking-wider opacity-75">
            <span className="truncate">{eyebrow}</span>
            <span className="w-2 h-2 rounded-full" style={{backgroundColor: tokens.accent}} />
          </div>
          <div className="my-auto">
            <div className={`${wordClass} uppercase`}>{displayWord}</div>
            <div
              className="mt-2 h-1.5 w-16 rounded-full"
              style={{backgroundColor: tokens.accent}}
            />
          </div>
          <div className="flex items-center justify-between text-[10px] font-medium">
            <span className="opacity-70 truncate">{repo.owner}</span>
            <span
              className="px-2 py-0.5 rounded text-[10px] font-semibold"
              style={{
                backgroundColor: tokens.accent,
                color: tokens.accentContrast,
              }}
            >
              {repo.category}
            </span>
          </div>
        </div>
      )}

      {/* 2. Swiss Grid Motif */}
      {motif === 'swiss-grid' && (
        <div className="relative w-full h-full grid grid-cols-12 grid-rows-6">
          <div
            className="col-span-12 row-span-1 px-3 flex items-center justify-between text-[10px] font-mono border-b"
            style={{borderColor: tokens.border}}
          >
            <span className="opacity-70 truncate">{eyebrow}</span>
            <span style={{color: tokens.accent}}>{tokens.radius}</span>
          </div>
          <div
            className="col-span-8 row-span-4 p-3 flex flex-col justify-end border-r"
            style={{borderColor: tokens.border}}
          >
            <div className={wordClass}>{displayWord}</div>
          </div>
          <div className="col-span-4 row-span-4 flex flex-col">
            <div
              className="flex-1 border-b"
              style={{backgroundColor: tokens.accent, borderColor: tokens.border}}
            />
            <div
              className="flex-1"
              style={{backgroundColor: tokens.surface}}
            />
          </div>
          <div
            className="col-span-12 row-span-1 px-3 flex items-center justify-between text-[10px] font-mono border-t"
            style={{borderColor: tokens.border, backgroundColor: tokens.surface}}
          >
            <span className="opacity-65 truncate">{repo.moods.slice(0, 2).join(' · ')}</span>
            <span className="tabular-nums">{tokens.accent}</span>
          </div>
        </div>
      )}

      {/* 3. Bento UI Showcase Motif */}
      {motif === 'bento' && (
        <div className="w-full h-full p-3 grid grid-cols-12 grid-rows-6 gap-2">
          <div
            className="col-span-8 row-span-4 p-3 flex flex-col justify-between border rounded-md"
            style={{
              backgroundColor: tokens.surface,
              borderColor: tokens.border,
              borderRadius: tokens.radius,
            }}
          >
            <span className="text-[10px] font-mono opacity-65 truncate">{eyebrow}</span>
            <div className={wordClass} style={{color: tokens.text}}>
              {displayWord}
            </div>
          </div>
          <div
            className="col-span-4 row-span-2 p-2 border rounded-md flex items-end justify-end"
            style={{
              backgroundColor: tokens.accent,
              borderColor: tokens.accent,
              borderRadius: tokens.radius,
            }}
          >
            <span
              className="text-[10px] font-mono font-semibold"
              style={{color: tokens.accentContrast}}
            >
              UI
            </span>
          </div>
          <div
            className="col-span-4 row-span-2 p-2 border rounded-md flex flex-col justify-between"
            style={{
              backgroundColor: tokens.surface,
              borderColor: tokens.border,
              borderRadius: tokens.radius,
            }}
          >
            <div className="h-1.5 w-8 rounded-full opacity-50" style={{backgroundColor: tokens.muted}} />
            <div className="h-1.5 w-12 rounded-full" style={{backgroundColor: tokens.accentAlt}} />
          </div>
          <div
            className="col-span-5 row-span-2 px-2.5 border rounded-md flex items-center justify-between"
            style={{
              backgroundColor: tokens.surface,
              borderColor: tokens.border,
              borderRadius: tokens.radius,
            }}
          >
            <span className="text-[10px] opacity-70 truncate">{repo.owner}</span>
          </div>
          <div
            className="col-span-7 row-span-2 px-2.5 border rounded-md flex items-center gap-1.5"
            style={{
              backgroundColor: tokens.surface,
              borderColor: tokens.border,
              borderRadius: tokens.radius,
            }}
          >
            {repo.swatches.map((hex, i) => (
              <span
                key={i}
                className="w-3 h-3 rounded-full border border-white/15"
                style={{backgroundColor: hex}}
              />
            ))}
            <span className="text-[10px] font-mono opacity-60 ml-auto">{tokens.fontStyle}</span>
          </div>
        </div>
      )}

      {/* 4. Terminal / MCP Command Console Motif */}
      {motif === 'terminal' && (
        <div className="w-full h-full p-3.5 flex flex-col justify-between font-mono">
          <div className="flex items-center justify-between border-b pb-2" style={{borderColor: tokens.border}}>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full" style={{backgroundColor: tokens.accent}} />
              <span className="w-2 h-2 rounded-full opacity-35" style={{backgroundColor: tokens.muted}} />
              <span className="w-2 h-2 rounded-full opacity-20" style={{backgroundColor: tokens.muted}} />
            </div>
            <span className="text-[10px] opacity-65 truncate">{eyebrow}</span>
          </div>
          <div className="space-y-1.5 my-auto text-[11px]">
            <div className="opacity-70">$ init {repo.id}</div>
            <div className="font-bold text-lg tracking-tight" style={{color: tokens.accent}}>
              &gt; {displayWord}
            </div>
            <div className="flex items-center gap-2 text-[10px] opacity-60">
              <span>status: ready</span>
              <span>·</span>
              <span>{repo.category}</span>
            </div>
          </div>
          <div className="h-1 w-full rounded-full overflow-hidden" style={{backgroundColor: tokens.surface}}>
            <div className="h-full w-2/3 rounded-full" style={{backgroundColor: tokens.accent}} />
          </div>
        </div>
      )}

      {/* 5. Shader / Procedural Glow Motif */}
      {motif === 'shader' && (
        <div className="relative w-full h-full p-4 flex flex-col justify-between overflow-hidden">
          <div
            className="absolute -right-8 -top-8 w-44 h-44 rounded-full opacity-65 blur-2xl"
            style={{backgroundColor: tokens.accent}}
          />
          <div
            className="absolute -left-6 -bottom-10 w-36 h-36 rounded-full opacity-45 blur-2xl"
            style={{backgroundColor: tokens.accentAlt}}
          />
          <div className="relative z-10 text-[10px] font-mono opacity-80">{eyebrow}</div>
          <div className="relative z-10 flex items-end justify-between">
            <div className={wordClass}>{displayWord}</div>
            <span className="text-[10px] font-mono opacity-75">GLSL</span>
          </div>
        </div>
      )}

      {/* 6. 3D Wireframe Geometric Motif */}
      {motif === 'wireframe' && (
        <div className="relative w-full h-full p-4 flex flex-col justify-between overflow-hidden">
          <svg
            viewBox="0 0 240 150"
            className="absolute inset-0 w-full h-full opacity-45"
            aria-hidden="true"
          >
            <g stroke={tokens.accent} strokeWidth="0.8" fill="none">
              <polygon points="120,18 205,60 205,112 120,136 35,112 35,60" />
              <line x1="120" y1="18" x2="120" y2="136" opacity="0.55" />
              <line x1="35" y1="60" x2="120" y2="96" opacity="0.55" />
              <line x1="205" y1="60" x2="120" y2="96" opacity="0.55" />
              <ellipse cx="120" cy="78" rx="68" ry="20" stroke={tokens.accentAlt} opacity="0.6" />
            </g>
          </svg>
          <div className="relative z-10 text-[10px] font-mono opacity-75">{eyebrow}</div>
          <div className="relative z-10 flex items-end justify-between">
            <div className={wordClass}>{displayWord}</div>
            <span className="text-[10px] font-mono opacity-70">WebGL</span>
          </div>
        </div>
      )}

      {/* 7. Technical Blueprint Diagram Motif */}
      {motif === 'blueprint' && (
        <div className="relative w-full h-full p-4 flex flex-col justify-between">
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `linear-gradient(to right, ${tokens.border} 1px, transparent 1px), linear-gradient(to bottom, ${tokens.border} 1px, transparent 1px)`,
              backgroundSize: '20px 20px',
            }}
          />
          <div className="relative z-10 flex items-center justify-between text-[10px] font-mono opacity-75">
            <span>{eyebrow}</span>
            <span style={{color: tokens.accent}}>A→B</span>
          </div>
          <div className="relative z-10 flex items-center justify-between gap-2 my-auto">
            <div
              className="px-2.5 py-2 border text-[10px] font-mono rounded"
              style={{backgroundColor: tokens.surface, borderColor: tokens.border}}
            >
              INPUT
            </div>
            <div className="flex-1 h-px relative" style={{backgroundColor: tokens.accent}}>
              <span
                className="absolute right-0 -top-1 w-2 h-2 rotate-45 border-t border-r"
                style={{borderColor: tokens.accent}}
              />
            </div>
            <div
              className="px-2.5 py-2 border text-xs font-bold rounded"
              style={{
                backgroundColor: tokens.accent,
                color: tokens.accentContrast,
                borderColor: tokens.accent,
              }}
            >
              {displayWord}
            </div>
          </div>
          <div className="relative z-10 text-[10px] font-mono opacity-60">
            orthogonal · typed nodes
          </div>
        </div>
      )}

      {/* 8. Cozy Game Tile Grid Motif */}
      {motif === 'cozy-grid' && (
        <div className="relative w-full h-full p-4 flex flex-col justify-between overflow-hidden">
          <div className="grid grid-cols-6 gap-1.5 w-36 opacity-85 ml-auto">
            {Array.from({length: 12}).map((_, idx) => (
              <div
                key={idx}
                className="aspect-square rounded-sm border"
                style={{
                  backgroundColor:
                    idx % 5 === 0
                      ? tokens.accent
                      : idx % 3 === 0
                        ? tokens.accentAlt
                        : tokens.surface,
                  borderColor: tokens.border,
                }}
              />
            ))}
          </div>
          <div className="mt-auto">
            <div className="text-[10px] font-mono opacity-75 mb-1">{eyebrow}</div>
            <div className={wordClass}>{displayWord}</div>
          </div>
        </div>
      )}

      {/* 9. Audio Waveform Motif */}
      {motif === 'audio-wave' && (
        <div className="w-full h-full p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] font-mono opacity-70">
            <span>{eyebrow}</span>
            <span style={{color: tokens.accent}}>48kHz</span>
          </div>
          <div className="flex items-end gap-1.5 h-16 my-auto">
            {[28, 52, 38, 76, 95, 62, 40, 88, 66, 48, 30, 72, 82, 46, 34].map(
              (h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-sm"
                  style={{
                    height: `${h}%`,
                    backgroundColor: i % 3 === 0 ? tokens.accentAlt : tokens.accent,
                    opacity: 0.45 + (h / 100) * 0.55,
                  }}
                />
              ),
            )}
          </div>
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold tracking-tight">{displayWord}</span>
            <span className="text-[10px] font-mono opacity-65">Web Audio</span>
          </div>
        </div>
      )}

      {/* 10. Keynote Deck Motif */}
      {motif === 'deck' && (
        <div className="w-full h-full p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] font-mono opacity-65">
            <span>{eyebrow}</span>
            <span className="tabular-nums" style={{color: tokens.accent}}>01 / 04</span>
          </div>
          <div
            className="my-auto p-3.5 border rounded-md"
            style={{backgroundColor: tokens.surface, borderColor: tokens.border}}
          >
            <div className={wordClass}>{displayWord}</div>
            <div className="mt-2 flex gap-1.5">
              <span className="h-1.5 w-12 rounded-full" style={{backgroundColor: tokens.accent}} />
              <span className="h-1.5 w-6 rounded-full opacity-35" style={{backgroundColor: tokens.muted}} />
            </div>
          </div>
          <div className="text-[10px] opacity-60">16:9 Stage · Keyboard Nav</div>
        </div>
      )}

      {/* 11. Orbital Spatial Motif */}
      {motif === 'orbit' && (
        <div className="relative w-full h-full p-4 flex flex-col justify-between overflow-hidden">
          <svg
            viewBox="0 0 240 150"
            className="absolute inset-0 w-full h-full"
            aria-hidden="true"
          >
            <circle cx="155" cy="70" r="54" fill="none" stroke={tokens.border} strokeWidth="1" />
            <circle cx="155" cy="70" r="34" fill="none" stroke={tokens.accent} strokeWidth="1" strokeDasharray="3 4" />
            <circle cx="155" cy="70" r="10" fill={tokens.accent} />
            <circle cx="189" cy="70" r="4" fill={tokens.accentAlt} />
          </svg>
          <div className="relative z-10 text-[10px] font-mono opacity-75">{eyebrow}</div>
          <div className="relative z-10">
            <div className={wordClass}>{displayWord}</div>
          </div>
        </div>
      )}

      {/* 12. Editorial / Typography Mat Motif */}
      {motif === 'editorial' && (
        <div className="w-full h-full p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] border-b pb-2" style={{borderColor: tokens.border}}>
            <span className="tracking-wider opacity-70 truncate">{eyebrow}</span>
            <span style={{color: tokens.accent}}>01</span>
          </div>
          <div className="my-auto">
            <div className={`${wordClass} italic`}>{displayWord}</div>
            <div className="mt-2 h-px w-24" style={{backgroundColor: tokens.accent}} />
          </div>
          <div className="text-[10px] opacity-65 truncate">{repo.reworkableFor}</div>
        </div>
      )}

      {/* 13. Particle Burst Motif */}
      {motif === 'particles' && (
        <div className="relative w-full h-full p-4 flex flex-col justify-between overflow-hidden">
          {[
            [22, 26, 4], [40, 18, 2.5], [68, 32, 6], [78, 16, 3], [86, 46, 5],
            [58, 52, 3.5], [72, 66, 4.5], [88, 72, 2.5], [46, 38, 2], [62, 22, 3],
          ].map(([x, y, s], i) => (
            <span
              key={i}
              className="absolute rounded-full"
              style={{
                left: `${x}%`,
                top: `${y}%`,
                width: `${s * 2}px`,
                height: `${s * 2}px`,
                backgroundColor: i % 2 === 0 ? tokens.accent : tokens.accentAlt,
                opacity: 0.45 + (i % 3) * 0.2,
              }}
            />
          ))}
          <div className="relative z-10 text-[10px] font-mono opacity-75">{eyebrow}</div>
          <div className="relative z-10">
            <div className={wordClass}>{displayWord}</div>
          </div>
        </div>
      )}

      {/* 14. Controls / Inspector Motif */}
      {motif === 'controls' && (
        <div className="w-full h-full p-3.5 flex flex-col justify-between">
          <div className="text-[10px] font-mono opacity-70">{eyebrow}</div>
          <div
            className="p-3 border rounded-md space-y-2"
            style={{
              backgroundColor: tokens.surface,
              borderColor: tokens.border,
              borderRadius: tokens.radius,
            }}
          >
            <div className="text-lg font-bold tracking-tight leading-none">{displayWord}</div>
            {[72, 48, 88].map((pct, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="w-8 h-1 rounded-full opacity-40" style={{backgroundColor: tokens.muted}} />
                <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{backgroundColor: tokens.border}}>
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${pct}%`,
                      backgroundColor: i === 1 ? tokens.accentAlt : tokens.accent,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="text-[10px] font-mono opacity-60">{repo.owner}</div>
        </div>
      )}

      {/* 15. Motion Timeline Motif */}
      {motif === 'timeline' && (
        <div className="w-full h-full p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[10px] font-mono opacity-70">
            <span>{eyebrow}</span>
            <span style={{color: tokens.accent}}>cubic-bezier</span>
          </div>
          <div className="space-y-2 my-auto">
            <div className={wordClass}>{displayWord}</div>
            <div className="space-y-1.5 pt-1">
              <div className="h-1.5 w-3/4 rounded-full" style={{backgroundColor: tokens.accent}} />
              <div className="h-1.5 w-1/2 rounded-full opacity-55" style={{backgroundColor: tokens.accentAlt}} />
              <div className="h-1.5 w-5/6 rounded-full opacity-25" style={{backgroundColor: tokens.muted}} />
            </div>
          </div>
          <div className="text-[10px] font-mono opacity-60">transform · opacity</div>
        </div>
      )}

      {/* 16. Pixel Art Motif */}
      {motif === 'pixel' && (
        <div className="relative w-full h-full p-4 flex flex-col justify-between overflow-hidden">
          <div className="grid grid-cols-5 gap-1 w-24 ml-auto">
            {[1,0,1,0,1, 0,1,1,1,0, 1,1,2,1,1, 0,1,1,1,0].map((v, i) => (
              <div
                key={i}
                className="aspect-square"
                style={{
                  backgroundColor:
                    v === 2 ? tokens.accentAlt : v === 1 ? tokens.accent : 'transparent',
                }}
              />
            ))}
          </div>
          <div className="mt-auto">
            <div className="text-[10px] font-mono opacity-75">{eyebrow}</div>
            <div className={`${wordClass} tracking-widest`}>{displayWord}</div>
          </div>
        </div>
      )}

      {/* 17. Layered Architecture Motif */}
      {motif === 'arch-layers' && (
        <div className="w-full h-full p-4 flex flex-col justify-between">
          <div className="text-[10px] font-mono opacity-70">{eyebrow}</div>
          <div className="space-y-1.5 my-auto">
            {['PRESENTATION', displayWord, 'DATA & AUTH'].map((label, i) => (
              <div
                key={label}
                className="px-3 py-1.5 border text-[11px] font-mono flex items-center justify-between"
                style={{
                  backgroundColor: i === 1 ? tokens.accent : tokens.surface,
                  color: i === 1 ? tokens.accentContrast : tokens.text,
                  borderColor: i === 1 ? tokens.accent : tokens.border,
                  borderRadius: tokens.radius,
                }}
              >
                <span className="font-semibold">{label}</span>
                <span className="opacity-70">0{i + 1}</span>
              </div>
            ))}
          </div>
          <div className="text-[10px] font-mono opacity-60">{repo.owner}</div>
        </div>
      )}

      {/* 18. Typography Specimen Motif */}
      {motif === 'specimen' && (
        <div className="relative w-full h-full p-4 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between text-[10px] font-mono opacity-70">
            <span>{eyebrow}</span>
            <span style={{color: tokens.accent}}>{tokens.fontStyle}</span>
          </div>
          <div className="my-auto flex items-baseline justify-between">
            <div className={large ? 'text-6xl font-bold leading-none' : 'text-5xl font-bold leading-none'}>
              {displayWord}
            </div>
            <div
              className="w-8 h-8 rounded-full opacity-90"
              style={{backgroundColor: tokens.accent}}
            />
          </div>
          <div className="text-[10px] opacity-60">{tokens.bg} · {tokens.accent}</div>
        </div>
      )}
    </div>
  );
}
