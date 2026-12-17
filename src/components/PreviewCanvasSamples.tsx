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
import {DEFAULT_NARRATIVE} from '../data/templates';
import {
  ProductNarrative,
  RepoTemplate,
  ViewportSize,
  VisualTokens,
} from '../types/repo';
import {sanitizeUserInput} from '../utils/sanitize';

interface PreviewCanvasSamplesProps {
  item: RepoTemplate;
  viewport: ViewportSize;
  narrative: ProductNarrative;
  stackLabel: string;
}

type BrandVariant = 'claude' | 'apple' | 'spotify';

const BRAND_OVERRIDES: Record<
  BrandVariant,
  Partial<VisualTokens> & {label: string; cta: string}
> = {
  claude: {
    label: 'Claude',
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
    cta: 'Launch App',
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
  narrative,
  stackLabel,
}: PreviewCanvasSamplesProps) {
  const [brandVariant, setBrandVariant] = useState<BrandVariant>('claude');
  const [activeTab, setActiveTab] = useState<'overview' | 'tokens' | 'rules'>(
    'overview',
  );
  const [slideIndex, setSlideIndex] = useState(0);
  const [selectedNode, setSelectedNode] = useState<'edge' | 'worker' | 'data'>(
    'worker',
  );
  const [motionStep, setMotionStep] = useState(0);
  const [toggleEnabled, setToggleEnabled] = useState(true);

  const productName =
    sanitizeUserInput(narrative.productName, 80).trim() ||
    DEFAULT_NARRATIVE.productName;
  const narrativeArc =
    sanitizeUserInput(narrative.narrativeArc, 260).trim() ||
    DEFAULT_NARRATIVE.narrativeArc;
  const visualMood =
    sanitizeUserInput(narrative.visualMood, 80).trim() ||
    DEFAULT_NARRATIVE.visualMood;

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
        kicker: `${productName} · Narrative`,
        title: `${productName}: Built for ${visualMood}.`,
        body: narrativeArc,
      },
      {
        index: '02 / 03',
        kicker: 'Stack Architecture',
        title: stackLabel,
        body: `Reworked from ${item.name} keeping clean typographic focal points and predictable keyboard stepping.`,
      },
      {
        index: '03 / 03',
        kicker: 'Design System',
        title: `${tokens.fontStyle} · r=${tokens.radius}`,
        body: item.keepRules[0],
      },
    ];
    const current = slides[slideIndex];

    return (
      <div
        className="w-full min-h-[400px] flex flex-col justify-between p-6 transition-colors"
        style={{
          backgroundColor: tokens.bg,
          color: tokens.text,
          fontFamily: fontFamilyStyle,
        }}
      >
        <div
          className="flex items-center justify-between gap-4 border-b pb-3"
          style={{borderColor: tokens.border}}
        >
          <span
            className="text-xs font-medium tracking-tight"
            style={{color: tokens.muted}}
          >
            {current.kicker}
          </span>
          <span
            className="text-xs font-mono tabular-nums"
            style={{color: tokens.accent}}
          >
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

        <div
          className="flex items-center justify-between pt-3 border-t"
          style={{borderColor: tokens.border}}
        >
          <span className="text-xs" style={{color: tokens.muted}}>
            {productName} · {item.name}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setSlideIndex((i) => (i - 1 + slides.length) % slides.length)
              }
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
  if (
    item.archetype === 'technical-diagram' ||
    item.archetype === 'arch-blueprint'
  ) {
    const nodeDetails = {
      edge: {
        title: `${productName} Edge Delivery`,
        spec: `${stackLabel} · Public narrative pages served globally`,
        route: 'GET / -> dist/index.html',
      },
      worker: {
        title: `${productName} Core Workflow`,
        spec: narrativeArc,
        route: `mood="${visualMood}" · source=${item.owner}`,
      },
      data: {
        title: 'Security & Persistence Plane',
        spec: 'Parameterized queries, sanitized inputs, UUID ownership isolation',
        route: 'src/data/templates.ts',
      },
    };

    const nodes: {
      id: 'edge' | 'worker' | 'data';
      label: string;
      sub: string;
    }[] = [
      {id: 'edge', label: '01. Narrative Layer', sub: 'Cloudflare Pages'},
      {id: 'worker', label: `02. ${productName}`, sub: visualMood},
      {id: 'data', label: '03. Data & Auth', sub: stackLabel},
    ];

    return (
      <div
        className="w-full min-h-[400px] p-5 sm:p-6 flex flex-col justify-between gap-5"
        style={{
          backgroundColor: tokens.bg,
          color: tokens.text,
          fontFamily: fontFamilyStyle,
        }}
      >
        <div
          className="flex items-center justify-between gap-4 border-b pb-3"
          style={{borderColor: tokens.border}}
        >
          <div className="text-xs font-semibold tracking-tight">
            {productName} · Architecture Blueprint
          </div>
          <div
            className="text-[11px] font-mono tabular-nums"
            style={{color: tokens.muted}}
          >
            {item.name}
          </div>
        </div>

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
                  backgroundColor: active
                    ? tokens.surfaceElevated
                    : tokens.surface,
                  borderColor: active ? tokens.accent : tokens.border,
                  borderRadius: tokens.radius,
                }}
              >
                <div
                  className="text-xs font-semibold truncate"
                  style={{color: active ? tokens.accent : tokens.text}}
                >
                  {node.label}
                </div>
                <div
                  className="text-[11px] mt-1 truncate"
                  style={{color: tokens.muted}}
                >
                  {node.sub}
                </div>
              </button>
            );
          })}
        </div>

        <div
          className="p-4 border space-y-2"
          style={{
            backgroundColor: tokens.surfaceElevated,
            borderColor: tokens.border,
            borderRadius: tokens.radius,
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold">
              {nodeDetails[selectedNode].title}
            </span>
            <span
              className="text-[11px] font-mono"
              style={{color: tokens.accent}}
            >
              Active Node
            </span>
          </div>
          <p className="text-xs leading-relaxed" style={{color: tokens.muted}}>
            {nodeDetails[selectedNode].spec}
          </p>
          <div
            className="px-2.5 py-1.5 text-[11px] font-mono border truncate"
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
      {
        label: 'Chapter 1',
        scale: 'scale-100',
        shift: 'translate-y-0',
        metric: '0ms · Resting',
      },
      {
        label: 'Chapter 2',
        scale: 'scale-[1.02]',
        shift: '-translate-y-1',
        metric: '140ms · cubic-bezier(0.16, 1, 0.3, 1)',
      },
      {
        label: 'Chapter 3',
        scale: 'scale-[1.03]',
        shift: '-translate-y-1.5',
        metric: '180ms · GPU transform',
      },
    ];
    const activeState = states[motionStep];

    return (
      <div
        className="w-full min-h-[400px] p-5 sm:p-6 flex flex-col justify-between gap-5"
        style={{
          backgroundColor: tokens.bg,
          color: tokens.text,
          fontFamily: fontFamilyStyle,
        }}
      >
        <div
          className="flex items-center justify-between gap-3 border-b pb-3"
          style={{borderColor: tokens.border}}
        >
          <span className="text-xs font-semibold truncate">
            {productName} · {visualMood}
          </span>
          <div className="flex items-center gap-1 shrink-0">
            {states.map((st, idx) => (
              <button
                key={st.label}
                type="button"
                onClick={() => setMotionStep(idx)}
                className="px-2.5 py-1 text-[11px] font-medium border transition-colors whitespace-nowrap"
                style={{
                  backgroundColor:
                    motionStep === idx ? tokens.accent : tokens.surface,
                  color:
                    motionStep === idx ? tokens.accentContrast : tokens.muted,
                  borderColor:
                    motionStep === idx ? tokens.accent : tokens.border,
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
            className={`w-full max-w-md p-5 border transition-transform duration-200 ease-out ${activeState.scale} ${activeState.shift}`}
            style={{
              backgroundColor: tokens.surfaceElevated,
              borderColor: motionStep === 2 ? tokens.accent : tokens.border,
              borderRadius: tokens.radius,
              boxShadow: tokens.shadow,
            }}
          >
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-xs font-semibold">{productName} Stage</span>
              <Play className="w-3.5 h-3.5" style={{color: tokens.accent}} />
            </div>
            <p
              className="text-xs leading-relaxed"
              style={{color: tokens.muted}}
            >
              {narrativeArc}
            </p>
            <div
              className="mt-4 pt-3 border-t flex items-center justify-between text-[11px] font-mono tabular-nums"
              style={{borderColor: tokens.border, color: tokens.accent}}
            >
              <span>{stackLabel}</span>
              <span>{activeState.metric}</span>
            </div>
          </div>
        </div>

        <div className="text-[11px]" style={{color: tokens.muted}}>
          Keep: {item.keepRules[0]}
        </div>
      </div>
    );
  }

  // Default / Adaptive Studio Specimen reflecting live Product Narrative
  const activeCta =
    item.archetype === 'design-md-brands'
      ? BRAND_OVERRIDES[brandVariant].cta
      : `Launch ${productName}`;

  return (
    <div
      className="w-full min-h-[400px] flex flex-col justify-between transition-colors"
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
          {productName}
        </div>

        {!isCompactWidth && (
          <div
            className="flex items-center gap-4 text-xs"
            style={{color: tokens.muted}}
          >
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
        {item.archetype === 'design-md-brands' && (
          <div className="flex items-center gap-1.5 flex-wrap">
            {(['claude', 'apple', 'spotify'] as BrandVariant[]).map(
              (variant) => {
                const selected = brandVariant === variant;
                return (
                  <button
                    key={variant}
                    type="button"
                    onClick={() => setBrandVariant(variant)}
                    className="px-2.5 py-1 text-[11px] font-medium border transition-colors"
                    style={{
                      backgroundColor: selected
                        ? tokens.accent
                        : tokens.surface,
                      color: selected ? tokens.accentContrast : tokens.muted,
                      borderColor: selected ? tokens.accent : tokens.border,
                      borderRadius: tokens.radius,
                    }}
                  >
                    {BRAND_OVERRIDES[variant].label} Token Skin
                  </button>
                );
              },
            )}
          </div>
        )}

        <div
          className={`grid gap-5 items-stretch ${
            isCompactWidth ? 'grid-cols-1' : 'grid-cols-5'
          }`}
        >
          {/* Hero Narrative Block driven by user's Product Narrative */}
          <div
            className={`${
              isCompactWidth ? '' : 'col-span-3'
            } flex flex-col justify-between space-y-4`}
          >
            <div className="space-y-2.5">
              <div
                className="text-[11px] font-medium"
                style={{color: tokens.accent}}
              >
                {visualMood} · {stackLabel}
              </div>
              <h3 className="text-xl sm:text-2xl font-semibold tracking-tight leading-snug">
                {productName}
              </h3>
              <p
                className="text-xs sm:text-sm leading-relaxed"
                style={{color: tokens.muted}}
              >
                {narrativeArc}
              </p>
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
                <SlidersHorizontal
                  className="w-3.5 h-3.5"
                  style={{color: tokens.accent}}
                />
                <span>
                  {toggleEnabled ? 'Narrative Active' : 'Draft Preview'}
                </span>
              </button>
              <span
                className="text-xs font-mono tabular-nums"
                style={{color: tokens.muted}}
              >
                r={tokens.radius}
              </span>
            </div>
          </div>

          {/* Interactive Specimen Panel */}
          <div
            className={`${
              isCompactWidth ? '' : 'col-span-2'
            } p-4 border flex flex-col justify-between gap-3`}
            style={{
              backgroundColor: tokens.surfaceElevated,
              borderColor: tokens.border,
              borderRadius: tokens.radius,
              boxShadow: tokens.shadow,
            }}
          >
            <div className="flex items-center justify-between text-xs font-medium">
              <span className="inline-flex items-center gap-1.5">
                <Layers
                  className="w-3.5 h-3.5"
                  style={{color: tokens.accent}}
                />
                <span>Template Rework</span>
              </span>
              <span
                className="font-mono text-[11px] tabular-nums"
                style={{color: tokens.muted}}
              >
                {item.owner}
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <div
                className="flex items-start gap-2 pt-2 border-t"
                style={{borderColor: tokens.border}}
              >
                <Check
                  className="w-3.5 h-3.5 mt-0.5 shrink-0"
                  style={{color: tokens.accent}}
                />
                <span className="leading-relaxed" style={{color: tokens.muted}}>
                  {item.keepRules[0]}
                </span>
              </div>
              <div
                className="flex items-start gap-2 pt-2 border-t"
                style={{borderColor: tokens.border}}
              >
                <Check
                  className="w-3.5 h-3.5 mt-0.5 shrink-0"
                  style={{color: tokens.accent}}
                />
                <span className="leading-relaxed" style={{color: tokens.muted}}>
                  Reworkable for: {item.reworkableFor.join(' · ')}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                setActiveTab((t) =>
                  t === 'overview'
                    ? 'tokens'
                    : t === 'tokens'
                      ? 'rules'
                      : 'overview',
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
              <ChevronRight
                className="w-3.5 h-3.5"
                style={{color: tokens.accent}}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Clean Specimen Footer */}
      <div
        className="px-5 py-2.5 border-t flex items-center justify-between text-[11px]"
        style={{borderColor: tokens.border, color: tokens.muted}}
      >
        <span>{item.narrativeTags.slice(0, 3).join(' · ')}</span>
        <span className="font-mono tabular-nums">{tokens.accent}</span>
      </div>
    </div>
  );
}
