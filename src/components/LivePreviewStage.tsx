import {Check, Copy, ExternalLink} from 'lucide-react';
import {useMemo, useState} from 'react';
import {STACK_TEMPLATES} from '../data/templates';
import {
  ProductNarrative,
  RepoTemplate,
  StageTab,
  TargetStackId,
  ViewportSize,
} from '../types/repo';
import {resolveNarrativeSlots} from '../utils/promptBuilder';
import {copyPlainText} from '../utils/sanitize';
import {PreviewCanvasSamples} from './PreviewCanvasSamples';

interface LivePreviewStageProps {
  item: RepoTemplate;
  viewport: ViewportSize;
  onViewportChange: (next: ViewportSize) => void;
  narrative: ProductNarrative;
  stackId: TargetStackId;
}

export function LivePreviewStage({
  item,
  viewport,
  onViewportChange,
  narrative,
  stackId,
}: LivePreviewStageProps) {
  const [stageTab, setStageTab] = useState<StageTab>('preview');
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [copiedMd, setCopiedMd] = useState(false);

  const stack =
    STACK_TEMPLATES.find((s) => s.id === stackId) ?? STACK_TEMPLATES[0];

  const resolvedDesignMd = useMemo(
    () => resolveNarrativeSlots(item.designMd, narrative, stack.stackProfile),
    [item.designMd, narrative, stack.stackProfile],
  );

  const resolvedKeepRules = useMemo(
    () =>
      item.keepRules.map((rule) =>
        resolveNarrativeSlots(rule, narrative, stack.stackProfile),
      ),
    [item.keepRules, narrative, stack.stackProfile],
  );

  const resolvedAdaptRules = useMemo(
    () =>
      item.adaptRules.map((rule) =>
        resolveNarrativeSlots(rule, narrative, stack.stackProfile),
      ),
    [item.adaptRules, narrative, stack.stackProfile],
  );

  const handleCopyHex = async (hex: string) => {
    const ok = await copyPlainText(hex);
    if (ok) {
      setCopiedHex(hex);
      setTimeout(() => setCopiedHex(null), 1500);
    }
  };

  const handleCopyDesignMd = async () => {
    const ok = await copyPlainText(resolvedDesignMd);
    if (ok) {
      setCopiedMd(true);
      setTimeout(() => setCopiedMd(false), 1600);
    }
  };

  const tokenRows = [
    {label: 'Canvas Background', token: '--bg', hex: item.tokens.bg},
    {label: 'Secondary Surface', token: '--surface', hex: item.tokens.surface},
    {
      label: 'Elevated Surface',
      token: '--surface-elevated',
      hex: item.tokens.surfaceElevated,
    },
    {label: 'Hairline Border', token: '--border', hex: item.tokens.border},
    {label: 'Primary Ink', token: '--text', hex: item.tokens.text},
    {label: 'Muted Ink', token: '--muted', hex: item.tokens.muted},
    {label: 'Accent Cue', token: '--accent', hex: item.tokens.accent},
  ];

  const viewportFrameClass =
    viewport === 'mobile'
      ? 'max-w-[390px] mx-auto border border-[#27272A] rounded-xl overflow-hidden'
      : viewport === 'tablet'
        ? 'max-w-[768px] mx-auto border border-[#27272A] rounded-lg overflow-hidden'
        : 'w-full border border-[#27272A] rounded-lg overflow-hidden';

  return (
    <section className="flex flex-col h-full bg-[#09090B] min-w-0">
      {/* Stage Sub-Header */}
      <div className="px-4 py-2.5 border-b border-[#27272A] bg-[#111113]/60 flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2.5 min-w-0">
          <h1 className="text-sm font-semibold text-[#FAFAFA] truncate">
            {item.name}
          </h1>
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${item.name} source repository`}
            className="inline-flex items-center gap-1 text-[11px] text-[#A1A1AA] hover:text-[#F59E0B] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] rounded"
          >
            <span>Source</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        {/* View Switcher: Preview, Tokens, DESIGN.md */}
        <div
          role="tablist"
          aria-label="Center stage view"
          className="inline-flex items-center p-0.5 rounded-md bg-[#09090B] border border-[#27272A] shrink-0"
        >
          {(
            [
              {id: 'preview', label: 'Preview'},
              {id: 'tokens', label: 'Tokens'},
              {id: 'design-md', label: 'DESIGN.md'},
            ] as {id: StageTab; label: string}[]
          ).map((tab) => {
            const active = stageTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setStageTab(tab.id)}
                className={`px-2.5 py-1 rounded text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] ${
                  active
                    ? 'bg-[#18181B] text-[#F59E0B]'
                    : 'text-[#A1A1AA] hover:text-[#FAFAFA]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Stage Content Area */}
      <div className="flex-1 overflow-y-auto p-4 lg:p-5">
        {stageTab === 'preview' && (
          <div className="space-y-4">
            {/* Mobile-only viewport quick switcher */}
            <div className="flex md:hidden items-center justify-between gap-2 text-[11px] text-[#A1A1AA]">
              <span>Stage Width</span>
              <div className="inline-flex items-center gap-1">
                {(['desktop', 'tablet', 'mobile'] as ViewportSize[]).map(
                  (vp) => (
                    <button
                      key={vp}
                      type="button"
                      onClick={() => onViewportChange(vp)}
                      className={`px-2 py-0.5 rounded capitalize ${
                        viewport === vp
                          ? 'bg-[#18181B] text-[#F59E0B] border border-[#27272A]'
                          : 'text-[#A1A1AA]'
                      }`}
                    >
                      {vp}
                    </button>
                  ),
                )}
              </div>
            </div>

            <div className={viewportFrameClass}>
              <PreviewCanvasSamples
                item={item}
                viewport={viewport}
                narrative={narrative}
                stackLabel={stack.shortLabel}
              />
            </div>

            {/* Keep vs Adapt Rework Rules */}
            <div className="pt-1 space-y-2.5">
              <p className="text-xs text-[#A1A1AA] leading-relaxed">
                {item.summary}
              </p>

              <div className="grid sm:grid-cols-2 gap-2.5">
                <div className="p-3.5 rounded-md bg-[#111113] border border-[#27272A] space-y-1.5">
                  <div className="text-[11px] font-semibold text-[#FAFAFA]">
                    Keep (Template Invariants)
                  </div>
                  <ul className="space-y-1.5">
                    {resolvedKeepRules.map((rule, idx) => (
                      <li
                        key={idx}
                        className="text-[11px] text-[#D4D4D8] leading-relaxed"
                      >
                        <span className="font-mono text-[#F59E0B] mr-1.5">
                          0{idx + 1}.
                        </span>
                        {rule}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-3.5 rounded-md bg-[#111113] border border-[#27272A] space-y-1.5">
                  <div className="text-[11px] font-semibold text-[#FAFAFA]">
                    Adapt (Reworked for Narrative)
                  </div>
                  <ul className="space-y-1.5">
                    {resolvedAdaptRules.map((rule, idx) => (
                      <li
                        key={idx}
                        className="text-[11px] text-[#D4D4D8] leading-relaxed"
                      >
                        <span className="font-mono text-[#F59E0B] mr-1.5">
                          0{idx + 1}.
                        </span>
                        {rule}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {stageTab === 'tokens' && (
          <div className="space-y-5">
            <div className="border border-[#27272A] rounded-lg overflow-hidden bg-[#111113]">
              <div className="px-4 py-2.5 border-b border-[#27272A] flex items-center justify-between">
                <h2 className="text-xs font-semibold text-[#FAFAFA]">
                  Color & Surface Registry
                </h2>
                <span className="text-[11px] text-[#A1A1AA]">
                  Click any swatch to copy hex
                </span>
              </div>
              <div className="divide-y divide-[#27272A]">
                {tokenRows.map((row) => (
                  <button
                    key={row.token}
                    type="button"
                    onClick={() => handleCopyHex(row.hex)}
                    className="w-full px-4 py-2.5 flex items-center justify-between gap-4 text-left hover:bg-[#18181B] transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className="w-5 h-5 rounded border border-[#27272A] shrink-0"
                        style={{backgroundColor: row.hex}}
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-medium text-[#FAFAFA] truncate">
                          {row.label}
                        </div>
                        <div className="text-[11px] font-mono text-[#71717A]">
                          {row.token}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-xs font-mono tabular-nums text-[#E4E4E7]">
                        {copiedHex === row.hex ? 'Copied' : row.hex}
                      </span>
                      {copiedHex === row.hex ? (
                        <Check className="w-3.5 h-3.5 text-[#F59E0B]" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 text-[#71717A]" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                {label: 'Radius', value: item.tokens.radius},
                {label: 'Typography', value: item.tokens.fontStyle},
                {label: 'Density', value: item.tokens.density},
                {
                  label: 'Elevation',
                  value: item.tokens.shadow === 'none' ? 'Flat 1px' : 'Soft Lift',
                },
              ].map((spec) => (
                <div
                  key={spec.label}
                  className="p-3 rounded-md bg-[#111113] border border-[#27272A]"
                >
                  <div className="text-[11px] text-[#A1A1AA]">{spec.label}</div>
                  <div className="mt-1 text-xs font-mono font-medium text-[#FAFAFA]">
                    {spec.value}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {stageTab === 'design-md' && (
          <div className="border border-[#27272A] rounded-lg bg-[#111113] overflow-hidden">
            <div className="px-4 py-2.5 border-b border-[#27272A] flex items-center justify-between gap-2">
              <span className="text-xs font-mono text-[#A1A1AA]">
                DESIGN.md · Rewritten for {narrative.productName || 'Product'}
              </span>
              <button
                type="button"
                onClick={handleCopyDesignMd}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium bg-[#18181B] border border-[#27272A] hover:border-[#F59E0B] text-[#FAFAFA] transition-colors"
              >
                {copiedMd ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#F59E0B]" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#A1A1AA]" />
                    <span>Copy DESIGN.md</span>
                  </>
                )}
              </button>
            </div>
            <pre className="p-4 text-xs font-mono text-[#E4E4E7] whitespace-pre-wrap leading-relaxed overflow-x-auto">
              {resolvedDesignMd}
            </pre>
          </div>
        )}
      </div>

      {/* Bottom Token Swatch Strip */}
      <div className="px-4 py-2 border-t border-[#27272A] bg-[#111113] flex items-center justify-between gap-3 overflow-x-auto shrink-0">
        <div className="flex items-center gap-2 shrink-0">
          {[
            {name: 'BG', hex: item.tokens.bg},
            {name: 'Surface', hex: item.tokens.surfaceElevated},
            {name: 'Border', hex: item.tokens.border},
            {name: 'Ink', hex: item.tokens.text},
            {name: 'Accent', hex: item.tokens.accent},
          ].map((sw) => (
            <button
              key={sw.name}
              type="button"
              onClick={() => handleCopyHex(sw.hex)}
              title={`Copy ${sw.name} (${sw.hex})`}
              className="inline-flex items-center gap-1.5 px-2 py-1 rounded bg-[#09090B] border border-[#27272A] hover:border-[#F59E0B]/60 text-[11px] font-mono tabular-nums text-[#E4E4E7] transition-colors whitespace-nowrap shrink-0"
            >
              <span
                className="w-2.5 h-2.5 rounded-sm border border-[#27272A]"
                style={{backgroundColor: sw.hex}}
              />
              <span className="text-[#A1A1AA]">{sw.name}</span>
              <span>{copiedHex === sw.hex ? 'Copied' : sw.hex}</span>
            </button>
          ))}
        </div>

        <div className="hidden sm:flex items-center gap-2 text-[11px] font-mono text-[#71717A] shrink-0">
          <span>{item.tokens.fontStyle}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{item.tokens.radius}</span>
        </div>
      </div>
    </section>
  );
}
