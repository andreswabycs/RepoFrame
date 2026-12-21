import {
  Bookmark,
  BookmarkPlus,
  Check,
  Copy,
  Download,
  ExternalLink,
  Monitor,
  ShieldCheck,
  Smartphone,
  Tablet,
  Trash2,
  X,
} from 'lucide-react';
import {useEffect, useMemo, useState} from 'react';
import {
  MOOD_OPTIONS,
  SECURITY_CHECKLIST,
  STACK_TEMPLATES,
} from '../data/catalog';
import {
  CatalogRepo,
  PreviewViewport,
  ProductNarrative,
  PromptMode,
  SavedNarrativePreset,
  SecurityCheckId,
  TargetStackId,
} from '../types/repo';
import {assembleStudioPrompt, resolveNarrativeSlots} from '../utils/promptBuilder';
import {
  copyPlainText,
  downloadMarkdownFile,
  sanitizeUserInput,
} from '../utils/sanitize';
import {LiveMiniPreview} from './LiveMiniPreview';

interface PreviewRemixModalProps {
  repo: CatalogRepo | null;
  onClose: () => void;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  narrative: ProductNarrative;
  onNarrativeChange: (next: ProductNarrative) => void;
  stackId: TargetStackId;
  onStackChange: (next: TargetStackId) => void;
  mode: PromptMode;
  onModeChange: (next: PromptMode) => void;
  securityIds: SecurityCheckId[];
  onToggleSecurity: (id: SecurityCheckId) => void;
  presets: SavedNarrativePreset[];
  onSavePreset: (name: string) => void;
  onLoadPreset: (preset: SavedNarrativePreset) => void;
  onDeletePreset: (id: string) => void;
}

export function PreviewRemixModal({
  repo,
  onClose,
  isFavorite,
  onToggleFavorite,
  narrative,
  onNarrativeChange,
  stackId,
  onStackChange,
  mode,
  onModeChange,
  securityIds,
  onToggleSecurity,
  presets,
  onSavePreset,
  onLoadPreset,
  onDeletePreset,
}: PreviewRemixModalProps) {
  const [stageTab, setStageTab] = useState<'preview' | 'tokens' | 'design-md'>('preview');
  const [viewport, setViewport] = useState<PreviewViewport>('desktop');
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [presetName, setPresetName] = useState('');
  const [showPresetForm, setShowPresetForm] = useState(false);

  useEffect(() => {
    if (!repo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [repo, onClose]);

  const activeStack =
    STACK_TEMPLATES.find((s) => s.id === stackId) ?? STACK_TEMPLATES[0];

  const assembledPrompt = useMemo(() => {
    if (!repo) return '';
    return assembleStudioPrompt({
      repo,
      stackId,
      mode,
      securityIds,
      narrative,
    });
  }, [repo, stackId, mode, securityIds, narrative]);

  const adaptedDesignMd = useMemo(() => {
    if (!repo) return '';
    return assembleStudioPrompt({
      repo,
      stackId,
      mode: 'design-md',
      securityIds,
      narrative,
    });
  }, [repo, stackId, securityIds, narrative]);

  const keepRules = useMemo(() => {
    if (!repo) return [];
    return repo.keepRules.map((r) =>
      resolveNarrativeSlots(r, narrative, activeStack.stackProfile),
    );
  }, [repo, narrative, activeStack.stackProfile]);

  const adaptRules = useMemo(() => {
    if (!repo) return [];
    return repo.adaptRules.map((r) =>
      resolveNarrativeSlots(r, narrative, activeStack.stackProfile),
    );
  }, [repo, narrative, activeStack.stackProfile]);

  if (!repo) return null;

  const tokenList = [
    {label: 'Canvas Background', token: '--bg', hex: repo.tokens.bg},
    {label: 'Surface', token: '--surface', hex: repo.tokens.surface},
    {label: 'Border', token: '--border', hex: repo.tokens.border},
    {label: 'Primary Ink', token: '--text', hex: repo.tokens.text},
    {label: 'Muted Ink', token: '--muted', hex: repo.tokens.muted},
    {label: 'Primary Accent', token: '--accent', hex: repo.tokens.accent},
    {label: 'Secondary Accent', token: '--accent-alt', hex: repo.tokens.accentAlt},
  ];

  const viewportWidthClass =
    viewport === 'mobile'
      ? 'max-w-[340px]'
      : viewport === 'tablet'
        ? 'max-w-[540px]'
        : 'max-w-full';

  const handleCopyPrompt = async () => {
    const ok = await copyPlainText(assembledPrompt);
    if (ok) {
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 2200);
    }
  };

  const handleCopyHex = async (hex: string) => {
    const ok = await copyPlainText(hex);
    if (ok) {
      setCopiedHex(hex);
      setTimeout(() => setCopiedHex(null), 1400);
    }
  };

  const handleDownloadDesignMd = () => {
    const slug = sanitizeUserInput(narrative.productName, 40).trim() || repo.id;
    downloadMarkdownFile(`${slug}-DESIGN`, adaptedDesignMd);
  };

  const handlePresetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = sanitizeUserInput(presetName, 40).trim();
    if (!clean) return;
    onSavePreset(clean);
    setPresetName('');
    setShowPresetForm(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-5 bg-black/80 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={`${repo.name} live preview and prompt remixer`}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[1200px] max-h-[92vh] rounded-2xl bg-[#0A0A0C] text-[#FAFAFA] border border-[#24242C] shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="px-5 py-3.5 border-b border-[#24242C] bg-[#121216] flex items-center justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <div className="flex items-center gap-2 min-w-0">
              <h2 className="font-display text-sm sm:text-base font-bold text-[#FAFAFA] truncate">
                {repo.name}
              </h2>
              {repo.url && (
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] text-[#A1A1AA] hover:text-[#FDBA74] transition-colors shrink-0"
                >
                  <span>Source</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
            <p className="text-[11px] text-[#A1A1AA] truncate">
              {repo.category} · {repo.styleTags.join(' · ')}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowPresetForm((v) => !v)}
              className="hidden sm:inline-flex items-center gap-1.5 h-8 px-3 rounded-full border border-[#2E2E38] bg-[#18181D] text-[11px] text-[#D4D4D8] hover:text-white transition-colors cursor-pointer"
            >
              <BookmarkPlus className="w-3.5 h-3.5" />
              <span>Save Preset</span>
            </button>
            <button
              type="button"
              onClick={() => onToggleFavorite(repo.id)}
              aria-pressed={isFavorite}
              aria-label={isFavorite ? 'Remove favorite' : 'Save favorite'}
              className={`inline-flex items-center justify-center w-8 h-8 rounded-full border transition-colors cursor-pointer ${
                isFavorite
                  ? 'bg-[#C26D44]/20 border-[#C26D44]/65 text-[#FDBA74]'
                  : 'bg-[#18181D] border-[#2E2E38] text-[#A1A1AA] hover:text-white'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" fill={isFavorite ? 'currentColor' : 'none'} />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#18181D] border border-[#2E2E38] text-[#A1A1AA] hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Main Split Body */}
        <div className="flex-1 min-h-0 overflow-y-auto lg:overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* LEFT STAGE: Live Preview / Visual Tokens / Raw DESIGN.md */}
          <div className="lg:col-span-7 flex flex-col border-b lg:border-b-0 lg:border-r border-[#24242C] bg-[#0A0A0C] min-h-0">
            {/* Stage Controls Toolbar */}
            <div className="px-4 py-2.5 border-b border-[#24242C] bg-[#121216]/70 flex items-center justify-between gap-2 flex-wrap shrink-0">
              <div
                role="tablist"
                aria-label="Preview stage tabs"
                className="inline-flex items-center gap-1 p-0.5 rounded-full bg-[#0A0A0C] border border-[#24242C]"
              >
                {(
                  [
                    {id: 'preview', label: 'Live Preview'},
                    {id: 'tokens', label: 'Visual Tokens'},
                    {id: 'design-md', label: 'Raw DESIGN.md'},
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={stageTab === tab.id}
                    onClick={() => setStageTab(tab.id)}
                    className={`px-3 py-1 rounded-full text-[11px] font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      stageTab === tab.id
                        ? 'bg-[#FFFFFF] text-[#0A0A0C]'
                        : 'text-[#A1A1AA] hover:text-[#FAFAFA]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {stageTab === 'preview' && (
                <div
                  className="inline-flex items-center gap-1 p-0.5 rounded-full bg-[#0A0A0C] border border-[#24242C]"
                  aria-label="Viewport toggle"
                >
                  {(
                    [
                      {id: 'desktop', icon: Monitor, label: 'Desktop'},
                      {id: 'tablet', icon: Tablet, label: 'Tablet'},
                      {id: 'mobile', icon: Smartphone, label: 'Mobile'},
                    ] as const
                  ).map((vp) => {
                    const Icon = vp.icon;
                    const active = viewport === vp.id;
                    return (
                      <button
                        key={vp.id}
                        type="button"
                        onClick={() => setViewport(vp.id)}
                        aria-label={`${vp.label} viewport`}
                        aria-pressed={active}
                        className={`inline-flex items-center justify-center w-7 h-7 rounded-full transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#1A1A20] text-[#FAFAFA]'
                            : 'text-[#71717A] hover:text-[#FAFAFA]'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Stage Content */}
            <div className="flex-1 overflow-y-auto p-5 space-y-5">
              {stageTab === 'preview' && (
                <div className="space-y-4">
                  <div
                    className={`mx-auto w-full ${viewportWidthClass} transition-all duration-200 rounded-xl overflow-hidden border border-[#24242C] shadow-2xl aspect-[16/10]`}
                  >
                    <LiveMiniPreview repo={repo} large narrative={narrative} />
                  </div>
                  <p className="text-xs text-[#A1A1AA] leading-relaxed">
                    {repo.summary}
                  </p>
                  {/* Keep vs. Adapt Rules */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-xl bg-[#121216] border border-[#24242C] space-y-2">
                      <div className="text-[11px] font-semibold text-[#FAFAFA]">
                        Keep (Invariants)
                      </div>
                      <ul className="space-y-1.5 text-[11px] text-[#D4D4D8] leading-relaxed">
                        {keepRules.map((rule, idx) => (
                          <li key={idx}>
                            <span className="font-mono text-[#C26D44] mr-1.5">
                              0{idx + 1}.
                            </span>
                            {rule}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#121216] border border-[#24242C] space-y-2">
                      <div className="text-[11px] font-semibold text-[#FAFAFA]">
                        Adapt (For {narrative.productName || 'Your Product'})
                      </div>
                      <ul className="space-y-1.5 text-[11px] text-[#D4D4D8] leading-relaxed">
                        {adaptRules.map((rule, idx) => (
                          <li key={idx}>
                            <span className="font-mono text-[#FDBA74] mr-1.5">
                              0{idx + 1}.
                            </span>
                            {rule}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {stageTab === 'tokens' && (
                <div className="space-y-4">
                  <div className="rounded-xl border border-[#24242C] bg-[#121216] overflow-hidden">
                    <div className="px-4 py-2.5 border-b border-[#24242C] flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#FAFAFA]">
                        Color Swatches
                      </span>
                      <span className="text-[#A1A1AA]">Click to copy hex</span>
                    </div>
                    <div className="divide-y divide-[#24242C]">
                      {tokenList.map((entry) => (
                        <button
                          key={entry.token}
                          type="button"
                          onClick={() => handleCopyHex(entry.hex)}
                          className="w-full px-4 py-2.5 flex items-center justify-between gap-3 text-left hover:bg-[#1A1A20] transition-colors cursor-pointer"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              className="w-5 h-5 rounded border border-white/15 shrink-0"
                              style={{backgroundColor: entry.hex}}
                            />
                            <div className="min-w-0">
                              <div className="text-xs font-medium text-[#FAFAFA] truncate">
                                {entry.label}
                              </div>
                              <div className="text-[11px] font-mono text-[#71717A]">
                                {entry.token}
                              </div>
                            </div>
                          </div>
                          <span className="inline-flex items-center gap-1.5 text-xs font-mono tabular-nums text-[#E4E4E7]">
                            {copiedHex === entry.hex ? 'Copied' : entry.hex}
                            {copiedHex === entry.hex ? (
                              <Check className="w-3.5 h-3.5 text-[#C26D44]" />
                            ) : (
                              <Copy className="w-3.5 h-3.5 text-[#71717A]" />
                            )}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2.5 text-xs">
                    <div className="p-3 rounded-xl bg-[#121216] border border-[#24242C]">
                      <div className="text-[10px] text-[#71717A]">Type Voice</div>
                      <div className="font-semibold text-[#FAFAFA] mt-1">
                        {repo.tokens.fontStyle}
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-[#121216] border border-[#24242C]">
                      <div className="text-[10px] text-[#71717A]">Radius</div>
                      <div className="font-mono font-semibold text-[#FAFAFA] mt-1">
                        {repo.tokens.radius}
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-[#121216] border border-[#24242C]">
                      <div className="text-[10px] text-[#71717A]">Cross-Tags</div>
                      <div className="font-mono text-[11px] text-[#D4D4D8] mt-1 truncate">
                        {repo.tags.slice(0, 2).join(', ')}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {stageTab === 'design-md' && (
                <div className="rounded-xl border border-[#24242C] bg-[#121216] overflow-hidden">
                  <div className="px-4 py-2.5 border-b border-[#24242C] flex items-center justify-between text-xs font-mono text-[#A1A1AA]">
                    <span>DESIGN.md</span>
                    <span>{narrative.productName || 'Product'}</span>
                  </div>
                  <pre className="p-4 text-xs font-mono text-[#E4E4E7] whitespace-pre-wrap leading-relaxed overflow-x-auto select-text">
                    {adaptedDesignMd}
                  </pre>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT INSPECTOR: Narrative Slots, Stack, Security, Prompt Output */}
          <div className="lg:col-span-5 flex flex-col bg-[#121216]/45 min-h-0">
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {showPresetForm && (
                <form onSubmit={handlePresetSubmit} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={presetName}
                    onChange={(e) => setPresetName(sanitizeUserInput(e.target.value, 40))}
                    placeholder="Preset name..."
                    className="flex-1 h-8 px-3 rounded-full bg-[#0A0A0C] border border-[#24242C] text-xs text-[#FAFAFA] placeholder:text-[#71717A] focus:outline-none focus:border-[#C26D44]"
                  />
                  <button
                    type="submit"
                    className="h-8 px-3.5 rounded-full bg-[#FFFFFF] text-[#0A0A0C] text-xs font-semibold cursor-pointer"
                  >
                    Save
                  </button>
                </form>
              )}

              {presets.length > 0 && (
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                  <span className="text-[10px] text-[#71717A] shrink-0">Presets:</span>
                  {presets.map((preset) => (
                    <div
                      key={preset.id}
                      className="inline-flex items-center rounded-full bg-[#18181D] border border-[#2E2E38] shrink-0"
                    >
                      <button
                        type="button"
                        onClick={() => onLoadPreset(preset)}
                        className="px-2.5 py-0.5 text-[11px] text-[#E4E4E7] hover:text-[#FDBA74] cursor-pointer"
                      >
                        {preset.name}
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeletePreset(preset.id)}
                        aria-label={`Delete preset ${preset.name}`}
                        className="pr-2 pl-0.5 text-[#71717A] hover:text-white cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Narrative Slot Inputs */}
              <div className="p-3.5 rounded-xl bg-[#121216] border border-[#24242C] space-y-2.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-[#FAFAFA]">Narrative Slots</span>
                  <span className="font-mono text-[10px] text-[#71717A]">
                    Live updates preview
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label
                      htmlFor="modal-product-name"
                      className="block text-[10px] text-[#A1A1AA] mb-1"
                    >
                      Product Name
                    </label>
                    <input
                      id="modal-product-name"
                      type="text"
                      value={narrative.productName}
                      onChange={(e) =>
                        onNarrativeChange({
                          ...narrative,
                          productName: sanitizeUserInput(e.target.value, 60),
                        })
                      }
                      className="w-full h-8 px-2.5 rounded-lg bg-[#0A0A0C] border border-[#24242C] text-xs text-[#FAFAFA] focus:outline-none focus:border-[#C26D44]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="modal-visual-mood"
                      className="block text-[10px] text-[#A1A1AA] mb-1"
                    >
                      Visual Mood
                    </label>
                    <select
                      id="modal-visual-mood"
                      value={narrative.visualMood}
                      onChange={(e) =>
                        onNarrativeChange({
                          ...narrative,
                          visualMood: sanitizeUserInput(e.target.value, 60),
                        })
                      }
                      className="w-full h-8 px-2.5 rounded-lg bg-[#0A0A0C] border border-[#24242C] text-xs text-[#FAFAFA] focus:outline-none focus:border-[#C26D44]"
                    >
                      {MOOD_OPTIONS.map((mood) => (
                        <option key={mood} value={mood}>
                          {mood}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="modal-narrative-arc"
                    className="block text-[10px] text-[#A1A1AA] mb-1"
                  >
                    Narrative Arc / Core Story
                  </label>
                  <textarea
                    id="modal-narrative-arc"
                    rows={2}
                    value={narrative.narrativeArc}
                    onChange={(e) =>
                      onNarrativeChange({
                        ...narrative,
                        narrativeArc: sanitizeUserInput(e.target.value, 240),
                      })
                    }
                    className="w-full px-2.5 py-1.5 rounded-lg bg-[#0A0A0C] border border-[#24242C] text-xs text-[#FAFAFA] focus:outline-none focus:border-[#C26D44] resize-none leading-relaxed"
                  />
                </div>
              </div>

              {/* Stack Template Selector */}
              <div className="space-y-1.5">
                <div className="text-[11px] font-semibold text-[#FAFAFA]">
                  Stack Template
                </div>
                <div
                  role="radiogroup"
                  aria-label="Stack template selector"
                  className="grid grid-cols-3 gap-1.5"
                >
                  {STACK_TEMPLATES.map((stack) => {
                    const active = stackId === stack.id;
                    return (
                      <button
                        key={stack.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => onStackChange(stack.id)}
                        className={`p-2 rounded-lg border text-left transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#FFFFFF] text-[#0A0A0C] border-[#FFFFFF]'
                            : 'bg-[#121216] text-[#FAFAFA] border-[#24242C] hover:border-white/25'
                        }`}
                      >
                        <div className="text-[11px] font-semibold truncate">
                          {stack.shortLabel}
                        </div>
                        <div
                          className={`text-[9px] truncate mt-0.5 ${
                            active ? 'text-[#0A0A0C]/70' : 'text-[#71717A]'
                          }`}
                        >
                          {stack.costLabel}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Security Hygiene Toggles */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#FAFAFA]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#C26D44]" />
                    <span>Security Hygiene</span>
                  </span>
                  <span className="font-mono text-[10px] tabular-nums text-[#71717A]">
                    {securityIds.length}/{SECURITY_CHECKLIST.length}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {SECURITY_CHECKLIST.map((check) => {
                    const active = securityIds.includes(check.id);
                    return (
                      <button
                        key={check.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => onToggleSecurity(check.id)}
                        className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#C26D44]/20 text-[#FDBA74] border-[#C26D44]/55 font-medium'
                            : 'bg-[#121216] text-[#A1A1AA] border-[#24242C] hover:text-[#FAFAFA]'
                        }`}
                      >
                        {active && <Check className="w-2.5 h-2.5 shrink-0" />}
                        <span>{check.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Compiled Output Preview */}
              <div className="rounded-xl border border-[#24242C] bg-[#0A0A0C] overflow-hidden">
                <div className="px-3 py-1.5 border-b border-[#24242C] bg-[#121216] flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-1">
                    {(
                      [
                        {id: 'build-prompt', label: 'Prompt'},
                        {id: 'system-instruction', label: 'System'},
                        {id: 'design-md', label: 'DESIGN.md'},
                      ] as const
                    ).map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => onModeChange(m.id)}
                        className={`px-2 py-0.5 rounded-full text-[10px] font-medium transition-colors cursor-pointer ${
                          mode === m.id
                            ? 'bg-[#FFFFFF] text-[#0A0A0C]'
                            : 'text-[#A1A1AA] hover:text-[#FAFAFA]'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                  <span className="text-[10px] font-mono tabular-nums text-[#71717A]">
                    {assembledPrompt.length}c
                  </span>
                </div>
                <pre className="p-3 max-h-40 overflow-y-auto text-[11px] font-mono text-[#E4E4E7] whitespace-pre-wrap break-words leading-relaxed select-text">
                  {assembledPrompt}
                </pre>
              </div>
            </div>

            {/* Sticky Footer Actions */}
            <div className="px-5 py-3.5 border-t border-[#24242C] bg-[#121216] flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleCopyPrompt}
                className="flex-1 inline-flex items-center justify-center gap-2 h-10 px-4 rounded-full bg-[#FFFFFF] text-[#0A0A0C] hover:opacity-90 text-xs font-semibold transition-opacity cursor-pointer"
              >
                {copiedPrompt ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Copied Prompt</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy Prompt</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleDownloadDesignMd}
                aria-label="Download DESIGN.md"
                className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-full bg-[#18181D] border border-[#2E2E38] hover:border-white/30 text-[#FAFAFA] text-xs font-medium transition-colors whitespace-nowrap cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-[#C26D44]" />
                <span>DESIGN.md</span>
              </button>
            </div>
          </div>
        </div>

        {/* Copied confirmation toast */}
        {copiedPrompt && (
          <div
            role="status"
            className="absolute bottom-16 left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FFFFFF] text-[#0A0A0C] text-xs font-semibold shadow-xl"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Prompt copied — ready to paste into your AI tool</span>
          </div>
        )}
      </div>
    </div>
  );
}
