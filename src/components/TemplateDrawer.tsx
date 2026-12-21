import {
  Bookmark,
  BookmarkPlus,
  Check,
  Copy,
  Download,
  ExternalLink,
  ShieldCheck,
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
import {TemplatePreviewTile} from './TemplatePreviewTile';

interface TemplateDrawerProps {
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

export function TemplateDrawer({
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
}: TemplateDrawerProps) {
  const [drawerView, setDrawerView] = useState<'builder' | 'tokens' | 'design-md'>('builder');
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

  const handleCopyPrompt = async () => {
    const ok = await copyPlainText(assembledPrompt);
    if (ok) {
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 1800);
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
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={`${repo.name} inspector drawer`}
    >
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-2xl h-full bg-[#0A0A0B] border-l border-[#26262B] shadow-2xl flex flex-col">
        {/* Header */}
        <div className="px-5 py-3.5 border-b border-[#26262B] bg-[#131316] flex items-center justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <div className="flex items-center gap-2 min-w-0">
              <h2 className="text-sm sm:text-base font-semibold text-[#F4F4F5] truncate">
                {repo.name}
              </h2>
              {repo.url && (
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] text-[#A1A1AA] hover:text-[#C26D44] transition-colors shrink-0"
                >
                  <span>Source</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
            <p className="text-xs text-[#A1A1AA] truncate">
              {repo.category} · {repo.owner}
            </p>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => onToggleFavorite(repo.id)}
              aria-pressed={isFavorite}
              aria-label={isFavorite ? 'Remove favorite' : 'Save favorite'}
              className={`inline-flex items-center justify-center w-8 h-8 rounded-full border transition-colors cursor-pointer ${
                isFavorite
                  ? 'bg-[#C26D44]/20 border-[#C26D44]/60 text-[#FDBA74]'
                  : 'bg-[#0A0A0B] border-[#26262B] text-[#A1A1AA] hover:text-[#F4F4F5]'
              }`}
            >
              <Bookmark className="w-4 h-4" fill={isFavorite ? 'currentColor' : 'none'} />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close inspector drawer"
              className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#0A0A0B] border border-[#26262B] text-[#A1A1AA] hover:text-[#F4F4F5] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Sub-Tabs */}
        <div className="px-5 py-2.5 border-b border-[#26262B] bg-[#131316]/60 flex items-center justify-between gap-3 shrink-0">
          <div
            role="tablist"
            aria-label="Inspector tabs"
            className="inline-flex items-center gap-1 p-0.5 rounded-full bg-[#0A0A0B] border border-[#26262B]"
          >
            {(
              [
                {id: 'builder', label: 'Prompt Builder'},
                {id: 'tokens', label: 'Visual Tokens'},
                {id: 'design-md', label: 'DESIGN.md'},
              ] as const
            ).map((tab) => {
              const active = drawerView === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setDrawerView(tab.id)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#FFFFFF] text-[#0A0A0B]'
                      : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setShowPresetForm((v) => !v)}
            className="inline-flex items-center gap-1 text-[11px] font-medium text-[#A1A1AA] hover:text-[#C26D44] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <BookmarkPlus className="w-3.5 h-3.5" />
            <span>Save Preset</span>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {showPresetForm && (
            <form onSubmit={handlePresetSubmit} className="flex items-center gap-2">
              <input
                type="text"
                value={presetName}
                onChange={(e) => setPresetName(sanitizeUserInput(e.target.value, 40))}
                placeholder="Preset name (e.g. Full SaaS Studio)"
                className="flex-1 h-9 px-3 rounded-full bg-[#131316] border border-[#26262B] text-xs text-[#F4F4F5] placeholder:text-[#71717A] focus:outline-none focus:border-[#C26D44]"
              />
              <button
                type="submit"
                className="h-9 px-4 rounded-full bg-[#FFFFFF] text-[#0A0A0B] text-xs font-semibold cursor-pointer"
              >
                Save
              </button>
            </form>
          )}

          {presets.length > 0 && (
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              <span className="text-[11px] text-[#71717A] shrink-0 mr-1">
                Presets:
              </span>
              {presets.map((preset) => (
                <div
                  key={preset.id}
                  className="inline-flex items-center rounded-full bg-[#131316] border border-[#26262B] shrink-0"
                >
                  <button
                    type="button"
                    onClick={() => onLoadPreset(preset)}
                    className="px-2.5 py-1 text-[11px] text-[#E4E4E7] hover:text-[#C26D44] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {preset.name}
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeletePreset(preset.id)}
                    aria-label={`Delete preset ${preset.name}`}
                    className="pr-2 pl-0.5 py-1 text-[#71717A] hover:text-[#F4F4F5] cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Enlarged Preview + Keep / Adapt Rules */}
          <div className="space-y-4">
            <div className="rounded-xl overflow-hidden border border-[#26262B]">
              <TemplatePreviewTile repo={repo} large />
            </div>
            <p className="text-xs text-[#A1A1AA] leading-relaxed">
              {repo.summary}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-[#131316] border border-[#26262B] space-y-2">
                <div className="text-[11px] font-semibold text-[#F4F4F5]">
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
              <div className="p-3.5 rounded-xl bg-[#131316] border border-[#26262B] space-y-2">
                <div className="text-[11px] font-semibold text-[#F4F4F5]">
                  Adapt (For Your Narrative)
                </div>
                <ul className="space-y-1.5 text-[11px] text-[#D4D4D8] leading-relaxed">
                  {adaptRules.map((rule, idx) => (
                    <li key={idx}>
                      <span className="font-mono text-[#C26D44] mr-1.5">
                        0{idx + 1}.
                      </span>
                      {rule}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {drawerView === 'tokens' && (
            <div className="rounded-xl border border-[#26262B] bg-[#131316] overflow-hidden">
              <div className="px-4 py-2.5 border-b border-[#26262B] flex items-center justify-between text-xs">
                <span className="font-semibold text-[#F4F4F5]">
                  Visual Tokens
                </span>
                <span className="text-[#A1A1AA]">Click to copy hex</span>
              </div>
              <div className="divide-y divide-[#26262B]">
                {tokenList.map((entry) => (
                  <button
                    key={entry.token}
                    type="button"
                    onClick={() => handleCopyHex(entry.hex)}
                    className="w-full px-4 py-2.5 flex items-center justify-between gap-3 text-left hover:bg-[#1C1C21] transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className="w-5 h-5 rounded border border-white/15 shrink-0"
                        style={{backgroundColor: entry.hex}}
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-medium text-[#F4F4F5] truncate">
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
          )}

          {drawerView === 'design-md' && (
            <div className="rounded-xl border border-[#26262B] bg-[#131316] overflow-hidden">
              <div className="px-4 py-2.5 border-b border-[#26262B] flex items-center justify-between text-xs font-mono text-[#A1A1AA]">
                <span>DESIGN.md</span>
                <span>{narrative.productName || 'Product'}</span>
              </div>
              <pre className="p-4 text-xs font-mono text-[#E4E4E7] whitespace-pre-wrap leading-relaxed overflow-x-auto select-text">
                {adaptedDesignMd}
              </pre>
            </div>
          )}

          {drawerView === 'builder' && (
            <div className="space-y-5">
              {/* Live Narrative Slots */}
              <div className="p-4 rounded-xl bg-[#131316] border border-[#26262B] space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#F4F4F5]">
                    Narrative Slots
                  </span>
                  <span className="font-mono text-[10px] text-[#A1A1AA]">
                    {'{{PRODUCT_NAME}} · {{VISUAL_MOOD}}'}
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="drawer-product-name"
                      className="block text-[11px] text-[#A1A1AA] mb-1"
                    >
                      Product Name
                    </label>
                    <input
                      id="drawer-product-name"
                      type="text"
                      value={narrative.productName}
                      onChange={(e) =>
                        onNarrativeChange({
                          ...narrative,
                          productName: sanitizeUserInput(e.target.value, 60),
                        })
                      }
                      className="w-full h-9 px-3 rounded-lg bg-[#0A0A0B] border border-[#26262B] text-xs text-[#F4F4F5] focus:outline-none focus:border-[#C26D44]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="drawer-visual-mood"
                      className="block text-[11px] text-[#A1A1AA] mb-1"
                    >
                      Visual Mood
                    </label>
                    <select
                      id="drawer-visual-mood"
                      value={narrative.visualMood}
                      onChange={(e) =>
                        onNarrativeChange({
                          ...narrative,
                          visualMood: sanitizeUserInput(e.target.value, 60),
                        })
                      }
                      className="w-full h-9 px-3 rounded-lg bg-[#0A0A0B] border border-[#26262B] text-xs text-[#F4F4F5] focus:outline-none focus:border-[#C26D44]"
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
                    htmlFor="drawer-narrative-arc"
                    className="block text-[11px] text-[#A1A1AA] mb-1"
                  >
                    Narrative Arc / Core Story
                  </label>
                  <textarea
                    id="drawer-narrative-arc"
                    rows={2}
                    value={narrative.narrativeArc}
                    onChange={(e) =>
                      onNarrativeChange({
                        ...narrative,
                        narrativeArc: sanitizeUserInput(e.target.value, 240),
                      })
                    }
                    className="w-full px-3 py-2 rounded-lg bg-[#0A0A0B] border border-[#26262B] text-xs text-[#F4F4F5] focus:outline-none focus:border-[#C26D44] resize-none leading-relaxed"
                  />
                </div>
              </div>

              {/* Stack Template Selector */}
              <div className="space-y-2">
                <div className="text-xs font-semibold text-[#F4F4F5]">
                  Stack Template
                </div>
                <div
                  role="radiogroup"
                  aria-label="Stack template selector"
                  className="grid grid-cols-1 sm:grid-cols-3 gap-2"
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
                        className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#FFFFFF] text-[#0A0A0B] border-[#FFFFFF]'
                            : 'bg-[#131316] text-[#F4F4F5] border-[#26262B] hover:border-white/25'
                        }`}
                      >
                        <div className="text-xs font-semibold truncate">
                          {stack.shortLabel}
                        </div>
                        <div
                          className={`text-[10px] mt-1 line-clamp-2 ${
                            active ? 'text-[#0A0A0B]/75' : 'text-[#A1A1AA]'
                          }`}
                        >
                          {stack.stackProfile}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Security Defaults Toggles */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#F4F4F5]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#C26D44]" />
                    <span>Security Defaults</span>
                  </span>
                  <span className="font-mono text-[11px] tabular-nums text-[#71717A]">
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
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[11px] border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#C26D44]/25 text-[#FDBA74] border-[#C26D44]/60 font-medium'
                            : 'bg-[#131316] text-[#A1A1AA] border-[#26262B] hover:text-[#F4F4F5]'
                        }`}
                      >
                        {active && <Check className="w-3 h-3 shrink-0" />}
                        <span>{check.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Output Mode + Prompt Preview */}
              <div className="rounded-xl border border-[#26262B] bg-[#0A0A0B] overflow-hidden">
                <div className="px-3.5 py-2 border-b border-[#26262B] bg-[#131316] flex items-center justify-between gap-2 flex-wrap">
                  <div className="inline-flex items-center gap-1">
                    {(
                      [
                        {id: 'build-prompt', label: 'Build Prompt'},
                        {id: 'system-instruction', label: 'System Rules'},
                        {id: 'design-md', label: 'DESIGN.md'},
                      ] as const
                    ).map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => onModeChange(m.id)}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
                          mode === m.id
                            ? 'bg-[#FFFFFF] text-[#0A0A0B]'
                            : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                  <span className="text-[11px] font-mono tabular-nums text-[#71717A]">
                    {assembledPrompt.length} chars
                  </span>
                </div>
                <pre className="p-4 max-h-72 overflow-y-auto text-[11.5px] font-mono text-[#E4E4E7] whitespace-pre-wrap break-words leading-relaxed select-text">
                  {assembledPrompt}
                </pre>
              </div>
            </div>
          )}
        </div>

        {/* Sticky Footer Actions */}
        <div className="px-5 py-3.5 border-t border-[#26262B] bg-[#131316] flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleCopyPrompt}
            className="flex-1 min-w-[180px] inline-flex items-center justify-center gap-2 h-10 px-4 rounded-full bg-[#FFFFFF] text-[#0A0A0B] hover:bg-white/90 text-xs font-semibold transition-colors cursor-pointer"
          >
            {copiedPrompt ? (
              <>
                <Check className="w-4 h-4" />
                <span>Copied AI Studio Prompt</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copy AI Studio Prompt</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDownloadDesignMd}
            className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-full bg-[#0A0A0B] border border-[#26262B] hover:border-white/30 text-[#F4F4F5] text-xs font-medium transition-colors whitespace-nowrap cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-[#C26D44]" />
            <span>Download DESIGN.md</span>
          </button>
        </div>
      </div>
    </div>
  );
}
