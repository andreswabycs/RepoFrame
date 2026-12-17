import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  Layers,
  Play,
  SlidersHorizontal,
} from 'lucide-react';
import {useState} from 'react';
import {CatalogItem, ViewportSize, VisualTokens} from '../types/repo';

interface PreviewCanvasSamplesProps {
  item: CatalogItem;
  viewport: ViewportSize;
}

type BrandVariant = 'claude' | 'apple' | 'spotify';

const BRAND_OVERRIDES: Record<BrandVariant, Partial<VisualTokens> & {label: string; headline: string; cta: string}> = {
  claude: {
    label: 'Claude',
    headline: 'Thoughtful tools for careful reasoning.',
    cta: 'Open Workspace',
    bg: '#FAF8F5',
    surface: '#F2EFE9',
    surfaceElevated: '#FFFFFF',
    border: '#E5E0D8',
    text: '#1A1816',
    muted: '#6E675F',
    accent: '#D97757',
    accentContrast: '#FFFFFF',
    radius: '12px',
  },
  apple: {
    label: 'Apple',
    headline: 'Precision hardware meets quiet software.',
    cta: 'Explore Specs',
    bg: '#FFFFFF',
    surface: '#F5F5F7',
    surfaceElevated: '#FFFFFF',
    border: '#D2D2D7',
    text: '#1D1D1F',
    muted: '#6E6E73',
    accent: '#0071E3',
    accentContrast: '#FFFFFF',
    radius: '14px',
  },
  spotify: {
    label: 'Spotify',
    headline: 'High-contrast audio craft at global scale.',
    cta: 'Launch Player',
    bg: '#09090B',
    surface: '#121214',
    surfaceElevated: '#1C1C1F',
    border: '#27272A',
    text: '#FFFFFF',
    muted: '#A1A1AA',
    accent: '#1DB954',
    accentContrast: '#052E16',
    radius: '10px',
  },
};

export function PreviewCanvasSamples({
  item,
  viewport,
}: PreviewCanvasSamplesProps) {
  const [brandVariant, setBrandVariant] = useState<BrandVariant>('claude');
  const [activeTab, setActiveTab] = useState<'overview' | 'tokens' | 'rules'>('overview');
  const [slideIndex, setSlideIndex] = useState(0);
  const [selectedNode, setSelectedNode] = useState<'edge' | 'worker' | 'registry'>('worker');
  const [motionStep, setMotionStep] = useState(0);
  const [toggleEnabled, setToggleEnabled] = useState(true);

  const tokens: VisualTokens =
    item.archetype === 'design-md-brands'
      ? {...item.tokens, ...BRAND_OVERRIDES[brandVariant]}
      : item.tokens;

  const isCompactWidth = viewport === 'mobile';

  const fontFamilyStyle =
    tokens.fontStyle === 'Mono'
      ? 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace'
      : tokens.fontStyle === 'Serif'
        ? 'Georgia, Cambria, "Times New Roman", Times, serif'
        : 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';

  // Archetype 1: Keynote Slide Deck (frontend-slides)
  if (item.archetype === 'slide-deck') {
    const slides = [
      {
        index: '01 / 03',
        kicker: 'Design Architecture',
        title: 'One thesis per frame.',
        body: 'Eliminate dense paragraphs on stage. Lead with high-contrast scale, disciplined alignment, and concise numeric proof.',
      },
      {
        index: '02 / 03',
        kicker: 'Spatial Rhythm',
        title: '16:9 focal balance.',
        body: 'Anchor left-column typography against clean right-hand structural diagrams with predictable keyboard stepping.',
      },
      {
        index: '03 / 03',
        kicker: 'Export Pipeline',
        title: 'Static React to edge.',
        body: 'Zero slide-software lock-in. Ship interactive presentations straight from GitHub to Cloudflare Pages.',
      },
    ];
    const current = slides[slideIndex];

    return (
      <div
        className="w-full min-h-[420px] flex flex-col justify-between p-6 transition-colors"
        style={{
          backgroundColor: tokens.bg,
          color: tokens.text,
          fontFamily: fontFamilyStyle,
        }}
      >
        <div className="flex items-center justify-between gap-4 border-b pb-3" style={{borderColor: tokens.border}}>
          <span className="text-xs font-medium tracking-tight" style={{color: tokens.muted}}>
            {current.kicker}
          </span>
          <span className="text-xs font-mono tabular-nums" style={{color: tokens.accent}}>
            {current.index}
          </span>
        </div>

        <div className="my-auto py-8 max-w-xl space-y-3">
          <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight leading-tight">
            {current.title}
          </h3>
          <p className="text-sm leading-relaxed" style={{color: tokens.muted}}>
            {current.body}
          </p>
        </div>

        <div className="flex items-center justify-between pt-3 border-t" style={{borderColor: tokens.border}}>
          <span className="text-xs" style={{color: tokens.muted}}>
            {item.name}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSlideIndex((i) => (i - 1 + slides.length) % slides.length)}
              aria-label="Previous slide"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium border transition-colors"
              style={{
                borderColor: tokens.border,
                backgroundColor: tokens.surface,
                borderRadius: tokens.radius,
              }}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Prev
            </button>
            <button
              type="button"
              onClick={() => setSlideIndex((i) => (i + 1) % slides.length)}
              aria-label="Next slide"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium transition-colors"
              style={{
                backgroundColor: tokens.accent,
                color: tokens.accentContrast,
                borderRadius: tokens.radius,
              }}
            >
              Next
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Archetype 2: Technical Diagram / Architecture Blueprint
  if (item.archetype === 'technical-diagram' || item.archetype === 'arch-blueprint') {
    const nodeDetails = {
      edge: {
        title: 'Cloudflare Edge CDN',
        spec: 'Static assets cached at 300+ PoPs · 0ms cold start',
        route: 'GET /* -> dist/index.html',
      },
      worker: {
        title: 'Client Prompt Assembler',
        spec: 'Deterministic Markdown & token compiler · Zero API latency',
        route: 'assembleStudioPrompt(item, stack, checks)',
      },
      registry: {
        title: 'Static Catalog Registry',
        spec: 'GitHub-versioned TypeScript definitions · 21 curated systems',
        route: 'src/data/catalog.ts',
      },
    };

    const nodes: {id: 'edge' | 'worker' | 'registry'; label: string; sub: string}[] = [
      {id: 'edge', label: '01. Edge CDN', sub: 'Pages Static Host'},
      {id: 'worker', label: '02. Prompt Engine', sub: 'Token Compiler'},
      {id: 'registry', label: '03. Catalog Data', sub: 'GitHub Source'},
    ];

    return (
      <div
        className="w-full min-h-[420px] p-5 sm:p-6 flex flex-col justify-between gap-5"
        style={{
          backgroundColor: tokens.bg,
          color: tokens.text,
          fontFamily: fontFamilyStyle,
        }}
      >
        <div className="flex items-center justify-between gap-4 border-b pb-3" style={{borderColor: tokens.border}}>
          <div className="text-xs font-semibold tracking-tight">{item.name}</div>
          <div className="text-[11px] font-mono tabular-nums" style={{color: tokens.muted}}>
            {item.category} · System Topology
          </div>
        </div>

        {/* Interactive Schematic Pipeline */}
        <div
          className={`grid gap-3 items-center ${
            isCompactWidth ? 'grid-cols-1' : 'grid-cols-3'
          }`}
        >
          {nodes.map((node) => {
            const active = selectedNode === node.id;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedNode(node.id)}
                className="text-left p-3.5 border transition-colors"
                style={{
                  backgroundColor: active ? tokens.surfaceElevated : tokens.surface,
                  borderColor: active ? tokens.accent : tokens.border,
                  borderRadius: tokens.radius,
                }}
              >
                <div className="text-xs font-semibold" style={{color: active ? tokens.accent : tokens.text}}>
                  {node.label}
                </div>
                <div className="text-[11px] mt-1" style={{color: tokens.muted}}>
                  {node.sub}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Node Inspector */}
        <div
          className="p-4 border space-y-2"
          style={{
            backgroundColor: tokens.surfaceElevated,
            borderColor: tokens.border,
            borderRadius: tokens.radius,
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold">{nodeDetails[selectedNode].title}</span>
            <span className="text-[11px] font-mono" style={{color: tokens.accent}}>
              Selected Node
            </span>
          </div>
          <p className="text-xs" style={{color: tokens.muted}}>
            {nodeDetails[selectedNode].spec}
          </p>
          <div
            className="px-2.5 py-1.5 text-[11px] font-mono border"
            style={{
              backgroundColor: tokens.bg,
              borderColor: tokens.border,
              borderRadius: tokens.radius,
            }}
          >
            {nodeDetails[selectedNode].route}
          </div>
        </div>
      </div>
    );
  }

  // Archetype 3: Motion Craft / Scroll Narrative / Spatial 3D
  if (
    item.archetype === 'motion-craft' ||
    item.archetype === 'scroll-narrative' ||
    item.archetype === 'spatial-3d'
  ) {
    const states = [
      {label: 'Resting', scale: 'scale-100', shift: 'translate-y-0', metric: '0ms · idle'},
      {label: 'Engaged', scale: 'scale-[1.02]', shift: '-translate-y-1', metric: '140ms · cubic-bezier(0.16, 1, 0.3, 1)'},
      {label: 'Focused', scale: 'scale-[1.04]', shift: '-translate-y-1.5', metric: '180ms · GPU transform'},
    ];
    const activeState = states[motionStep];

    return (
      <div
        className="w-full min-h-[420px] p-5 sm:p-6 flex flex-col justify-between gap-5"
        style={{
          backgroundColor: tokens.bg,
          color: tokens.text,
          fontFamily: fontFamilyStyle,
        }}
      >
        <div className="flex items-center justify-between gap-3 border-b pb-3" style={{borderColor: tokens.border}}>
          <span className="text-xs font-semibold">{item.name}</span>
          <div className="flex items-center gap-1">
            {states.map((st, idx) => (
              <button
                key={st.label}
                type="button"
                onClick={() => setMotionStep(idx)}
                className="px-2.5 py-1 text-[11px] font-medium border transition-colors"
                style={{
                  backgroundColor: motionStep === idx ? tokens.accent : tokens.surface,
                  color: motionStep === idx ? tokens.accentContrast : tokens.muted,
                  borderColor: motionStep === idx ? tokens.accent : tokens.border,
                  borderRadius: tokens.radius,
                }}
              >
                {st.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center py-4">
          <div
            className={`w-full max-w-sm p-5 border transition-transform duration-200 ease-out ${activeState.scale} ${activeState.shift}`}
            style={{
              backgroundColor: tokens.surfaceElevated,
              borderColor: motionStep === 2 ? tokens.accent : tokens.border,
              borderRadius: tokens.radius,
              boxShadow: tokens.shadow,
            }}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold">Spatial Surface Frame</span>
              <Play className="w-3.5 h-3.5" style={{color: tokens.accent}} />
            </div>
            <p className="text-xs leading-relaxed" style={{color: tokens.muted}}>
              Compositor-only transforms preserve 60fps interaction budgets without triggering layout recalculation.
            </p>
            <div
              className="mt-4 pt-3 border-t flex items-center justify-between text-[11px] font-mono tabular-nums"
              style={{borderColor: tokens.border, color: tokens.accent}}
            >
              <span>Curve</span>
              <span>{activeState.metric}</span>
            </div>
          </div>
        </div>

        <div className="text-[11px]" style={{color: tokens.muted}}>
          {item.principles[0]}
        </div>
      </div>
    );
  }

  // Default / Adaptive Studio Specimen for DESIGN.md, Skills, Components, Galleries
  const activeTitle =
    item.archetype === 'design-md-brands'
      ? BRAND_OVERRIDES[brandVariant].headline
      : item.summary;

  const activeCta =
    item.archetype === 'design-md-brands'
      ? BRAND_OVERRIDES[brandVariant].cta
      : 'Apply System';

  return (
    <div
      className="w-full min-h-[420px] flex flex-col justify-between transition-colors"
      style={{
        backgroundColor: tokens.bg,
        color: tokens.text,
        fontFamily: fontFamilyStyle,
      }}
    >
      {/* Clean 3-Zone Specimen Header */}
      <div
        className="px-5 py-3.5 border-b flex items-center justify-between gap-4"
        style={{borderColor: tokens.border, backgroundColor: tokens.surface}}
      >
        <div className="text-xs font-semibold tracking-tight truncate">
          {item.owner}
        </div>

        {!isCompactWidth && (
          <div className="flex items-center gap-4 text-xs" style={{color: tokens.muted}}>
            {(['overview', 'tokens', 'rules'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className="capitalize transition-colors"
                style={{
                  color: activeTab === tab ? tokens.text : tokens.muted,
                  fontWeight: activeTab === tab ? 600 : 400,
                }}
              >
                {tab}
              </button>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={() => setToggleEnabled((prev) => !prev)}
          className="px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
          style={{
            backgroundColor: tokens.accent,
            color: tokens.accentContrast,
            borderRadius: tokens.radius,
          }}
        >
          {activeCta}
        </button>
      </div>

      {/* Main Stage Body */}
      <div className="p-5 sm:p-6 space-y-5 flex-1">
        {/* Optional Sub-preset bar for awesome-design-md */}
        {item.archetype === 'design-md-brands' && (
          <div className="flex items-center gap-1.5 flex-wrap">
            {(['claude', 'apple', 'spotify'] as BrandVariant[]).map((variant) => {
              const selected = brandVariant === variant;
              return (
                <button
                  key={variant}
                  type="button"
                  onClick={() => setBrandVariant(variant)}
                  className="px-2.5 py-1 text-[11px] font-medium border transition-colors"
                  style={{
                    backgroundColor: selected ? tokens.accent : tokens.surface,
                    color: selected ? tokens.accentContrast : tokens.muted,
                    borderColor: selected ? tokens.accent : tokens.border,
                    borderRadius: tokens.radius,
                  }}
                >
                  {BRAND_OVERRIDES[variant].label} DESIGN.md
                </button>
              );
            })}
          </div>
        )}

        <div className={`grid gap-5 items-stretch ${isCompactWidth ? 'grid-cols-1' : 'grid-cols-5'}`}>
          {/* Hero Narrative Block */}
          <div className={`${isCompactWidth ? '' : 'col-span-3'} flex flex-col justify-between space-y-4`}>
            <div className="space-y-2.5">
              <div className="text-[11px] font-medium" style={{color: tokens.accent}}>
                {item.category} · {tokens.fontStyle} · {tokens.density}
              </div>
              <h3 className="text-xl sm:text-2xl font-semibold tracking-tight leading-snug">
                {activeTitle}
              </h3>
            </div>

            <div className="flex items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => setToggleEnabled((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border transition-colors"
                style={{
                  backgroundColor: tokens.surfaceElevated,
                  borderColor: tokens.border,
                  borderRadius: tokens.radius,
                  boxShadow: tokens.shadow,
                }}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" style={{color: tokens.accent}} />
                <span>{toggleEnabled ? 'Tokens Active' : 'Tokens Paused'}</span>
              </button>
              <span className="text-xs font-mono tabular-nums" style={{color: tokens.muted}}>
                r={tokens.radius}
              </span>
            </div>
          </div>

          {/* Interactive Specimen Panel */}
          <div
            className={`${isCompactWidth ? '' : 'col-span-2'} p-4 border flex flex-col justify-between gap-3`}
            style={{
              backgroundColor: tokens.surfaceElevated,
              borderColor: tokens.border,
              borderRadius: tokens.radius,
              boxShadow: tokens.shadow,
            }}
          >
            <div className="flex items-center justify-between text-xs font-medium">
              <span className="inline-flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5" style={{color: tokens.accent}} />
                <span>Surface Specimen</span>
              </span>
              <span className="font-mono text-[11px] tabular-nums" style={{color: tokens.muted}}>
                AA
              </span>
            </div>

            <div className="space-y-2 text-xs">
              {item.principles.slice(0, 2).map((rule, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2 pt-2 border-t"
                  style={{borderColor: tokens.border}}
                >
                  <Check
                    className="w-3.5 h-3.5 mt-0.5 shrink-0"
                    style={{color: tokens.accent}}
                  />
                  <span className="leading-relaxed" style={{color: tokens.muted}}>
                    {rule}
                  </span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() =>
                setActiveTab((t) =>
                  t === 'overview' ? 'tokens' : t === 'tokens' ? 'rules' : 'overview',
                )
              }
              className="w-full inline-flex items-center justify-between px-3 py-1.5 text-xs font-medium border transition-colors"
              style={{
                backgroundColor: tokens.surface,
                borderColor: tokens.border,
                borderRadius: tokens.radius,
              }}
            >
              <span>Inspect {activeTab}</span>
              <ChevronRight className="w-3.5 h-3.5" style={{color: tokens.accent}} />
            </button>
          </div>
        </div>
      </div>

      {/* Clean Specimen Footer */}
      <div
        className="px-5 py-2.5 border-t flex items-center justify-between text-[11px]"
        style={{borderColor: tokens.border, color: tokens.muted}}
      >
        <span>{item.tags.slice(0, 3).join(' · ')}</span>
        <span className="font-mono tabular-nums">{tokens.accent}</span>
      </div>
    </div>
  );
}
