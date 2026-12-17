import {
  BookmarkPlus,
  Check,
  Copy,
  Download,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import {useMemo, useState} from 'react';
import {
  NARRATIVE_MOOD_PRESETS,
  SECURITY_CHECKLIST,
  STACK_TEMPLATES,
} from '../data/templates';
import {
  ProductNarrative,
  PromptMode,
  RepoTemplate,
  SavedNarrativePrompt,
  SecurityCheckId,
  TargetStackId,
} from '../types/repo';
import {assembleStudioPrompt} from '../utils/promptBuilder';
import {
  copyPlainText,
  downloadMarkdownFile,
  sanitizeUserInput,
} from '../utils/sanitize';

interface PromptBuilderPaneProps {
  item: RepoTemplate;
  stackId: TargetStackId;
  onStackChange: (next: TargetStackId) => void;
  mode: PromptMode;
  onModeChange: (next: PromptMode) => void;
  securityIds: SecurityCheckId[];
  onToggleSecurity: (id: SecurityCheckId) => void;
  narrative: ProductNarrative;
  onNarrativeChange: (next: ProductNarrative) => void;
  savedPrompts: SavedNarrativePrompt[];
  onSavePrompt: (name: string) => void;
  onLoadSavedPrompt: (saved: SavedNarrativePrompt) => void;
  onDeleteSavedPrompt: (id: string) => void;
}

export function PromptBuilderPane({
  item,
  stackId,
  onStackChange,
  mode,
  onModeChange,
  securityIds,
  onToggleSecurity,
  narrative,
  onNarrativeChange,
  savedPrompts,
  onSavePrompt,
  onLoadSavedPrompt,
  onDeleteSavedPrompt,
}: PromptBuilderPaneProps) {
  const [copied, setCopied] = useState(false);
  const [saveName, setSaveName] = useState('');
  const [showSaveForm, setShowSaveForm] = useState(false);

  const activeStack =
    STACK_TEMPLATES.find((s) => s.id === stackId) ?? STACK_TEMPLATES[0];

  const assembledPrompt = useMemo(
    () =>
      assembleStudioPrompt({
        item,
        stackId,
        mode,
        securityIds,
        narrative,
      }),
    [item, stackId, mode, securityIds, narrative],
  );

  const adaptedDesignMd = useMemo(
    () =>
      assembleStudioPrompt({
        item,
        stackId,
        mode: 'design-md',
        securityIds,
        narrative,
      }),
    [item, stackId, securityIds, narrative],
  );

  const handleCopy = async () => {
    const ok = await copyPlainText(assembledPrompt);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleDownloadDesignMd = () => {
    const slug =
      sanitizeUserInput(narrative.productName, 40).trim() || item.id;
    downloadMarkdownFile(`${slug}-DESIGN`, adaptedDesignMd);
  };

  const handleSaveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = sanitizeUserInput(saveName, 40).trim();
    if (!cleaned) return;
    onSavePrompt(cleaned);
    setSaveName('');
    setShowSaveForm(false);
  };

  const charCount = assembledPrompt.length;
  const lineCount = assembledPrompt.split('\n').length;

  return (
    <aside className="flex flex-col h-full bg-[#111113] text-[#FAFAFA] min-w-0">
      {/* Controls Scroll Container (keeps output reachable on shorter screens) */}
      <div className="px-3.5 pt-3 pb-2.5 border-b border-[#27272A] space-y-2.5 overflow-y-auto max-h-[58%]">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-xs font-semibold tracking-tight text-[#FAFAFA]">
            Narrative Prompt Builder
          </h2>
          <button
            type="button"
            onClick={() => setShowSaveForm((v) => !v)}
            className="inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] font-medium text-[#A1A1AA] hover:text-[#FAFAFA] hover:bg-[#18181B] border border-transparent hover:border-[#27272A] transition-colors whitespace-nowrap shrink-0"
          >
            <BookmarkPlus className="w-3.5 h-3.5 text-[#F59E0B]" />
            <span>Save Narrative</span>
          </button>
        </div>

        {/* Save Narrative Form */}
        {showSaveForm && (
          <form
            onSubmit={handleSaveSubmit}
            className="flex items-center gap-1.5"
          >
            <input
              type="text"
              value={saveName}
              onChange={(e) =>
                setSaveName(sanitizeUserInput(e.target.value, 40))
              }
              placeholder="Snapshot name (e.g. LedgerFlow SaaS)"
              aria-label="Saved narrative name"
              className="flex-1 h-7 px-2.5 rounded bg-[#09090B] border border-[#27272A] text-xs text-[#FAFAFA] placeholder:text-[#71717A] focus:outline-none focus:border-[#F59E0B]"
            />
            <button
              type="submit"
              className="h-7 px-2.5 rounded bg-[#F59E0B] text-[#09090B] text-xs font-semibold whitespace-nowrap shrink-0"
            >
              Save
            </button>
          </form>
        )}

        {/* Saved Narratives Strip */}
        {savedPrompts.length > 0 && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {savedPrompts.map((saved) => (
              <div
                key={saved.id}
                className="inline-flex items-center rounded bg-[#09090B] border border-[#27272A] shrink-0"
              >
                <button
                  type="button"
                  onClick={() => onLoadSavedPrompt(saved)}
                  className="px-2 py-0.5 text-[11px] text-[#E4E4E7] hover:text-[#F59E0B] transition-colors whitespace-nowrap"
                >
                  {saved.name}
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteSavedPrompt(saved.id)}
                  aria-label={`Delete saved narrative ${saved.name}`}
                  className="pr-1.5 pl-0.5 py-0.5 text-[#71717A] hover:text-[#FAFAFA]"
                >
                  <Trash2 className="w-2.5 h-2.5" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Product Narrative Inputs */}
        <div className="space-y-2 p-2.5 rounded-md bg-[#09090B] border border-[#27272A]">
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label
                htmlFor="product-name-input"
                className="block text-[11px] font-medium text-[#A1A1AA] mb-1"
              >
                Product Name
              </label>
              <input
                id="product-name-input"
                type="text"
                value={narrative.productName}
                onChange={(e) =>
                  onNarrativeChange({
                    ...narrative,
                    productName: sanitizeUserInput(e.target.value, 60),
                  })
                }
                placeholder="e.g. LedgerFlow"
                className="w-full h-7 px-2 rounded bg-[#111113] border border-[#27272A] text-xs text-[#FAFAFA] placeholder:text-[#71717A] focus:outline-none focus:border-[#F59E0B]"
              />
            </div>

            <div>
              <label
                htmlFor="visual-mood-select"
                className="block text-[11px] font-medium text-[#A1A1AA] mb-1"
              >
                Mood
              </label>
              <select
                id="visual-mood-select"
                value={narrative.visualMood}
                onChange={(e) =>
                  onNarrativeChange({
                    ...narrative,
                    visualMood: sanitizeUserInput(e.target.value, 60),
                  })
                }
                className="w-full h-7 px-2 rounded bg-[#111113] border border-[#27272A] text-xs text-[#FAFAFA] focus:outline-none focus:border-[#F59E0B]"
              >
                {NARRATIVE_MOOD_PRESETS.map((mood) => (
                  <option key={mood} value={mood}>
                    {mood}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="narrative-arc-input"
              className="block text-[11px] font-medium text-[#A1A1AA] mb-1"
            >
              Core Story / Audience
            </label>
            <textarea
              id="narrative-arc-input"
              rows={2}
              value={narrative.narrativeArc}
              onChange={(e) =>
                onNarrativeChange({
                  ...narrative,
                  narrativeArc: sanitizeUserInput(e.target.value, 240),
                })
              }
              placeholder="Who is it for, and what transformation does it deliver?"
              className="w-full px-2 py-1.5 rounded bg-[#111113] border border-[#27272A] text-xs text-[#FAFAFA] placeholder:text-[#71717A] focus:outline-none focus:border-[#F59E0B] resize-none leading-snug"
            />
          </div>
        </div>

        {/* Stack Template Selector */}
        <div className="space-y-1">
          <div className="text-[11px] font-medium text-[#A1A1AA]">
            Stack Template
          </div>
          <div
            role="radiogroup"
            aria-label="Reworkable stack template"
            className="grid grid-cols-3 gap-1 p-0.5 rounded-md bg-[#09090B] border border-[#27272A]"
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
                  className={`px-1.5 py-1.5 rounded text-[11px] font-medium transition-colors truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] ${
                    active
                      ? 'bg-[#18181B] text-[#F59E0B]'
                      : 'text-[#A1A1AA] hover:text-[#FAFAFA]'
                  }`}
                >
                  {stack.shortLabel}
                </button>
              );
            })}
          </div>
          <p className="text-[11px] text-[#71717A] leading-snug">
            {activeStack.stackProfile}
          </p>
        </div>

        {/* Output Mode Switcher */}
        <div
          role="tablist"
          aria-label="Prompt output mode"
          className="grid grid-cols-3 gap-1 p-0.5 rounded-md bg-[#09090B] border border-[#27272A]"
        >
          {(
            [
              {id: 'build-prompt', label: 'Build Prompt'},
              {id: 'system-instruction', label: 'System Rules'},
              {id: 'design-md', label: 'DESIGN.md'},
            ] as {id: PromptMode; label: string}[]
          ).map((tab) => {
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onModeChange(tab.id)}
                className={`px-2 py-1 rounded text-[11px] font-medium transition-colors truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] ${
                  active
                    ? 'bg-[#18181B] text-[#FAFAFA] border border-[#27272A]'
                    : 'text-[#A1A1AA] hover:text-[#FAFAFA] border border-transparent'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Security & Quality Toggles */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px]">
            <span className="inline-flex items-center gap-1 font-medium text-[#A1A1AA]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span>Security & Quality Defaults</span>
            </span>
            <span className="font-mono tabular-nums text-[#71717A]">
              {securityIds.length}/{SECURITY_CHECKLIST.length}
            </span>
          </div>
          <div className="flex flex-wrap gap-1">
            {SECURITY_CHECKLIST.map((check) => {
              const active = securityIds.includes(check.id);
              return (
                <button
                  key={check.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onToggleSecurity(check.id)}
                  className={`inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] ${
                    active
                      ? 'bg-[#F59E0B]/15 text-[#F59E0B] border border-[#F59E0B]/40 font-medium'
                      : 'bg-[#09090B] text-[#A1A1AA] hover:text-[#FAFAFA] border border-[#27272A]'
                  }`}
                >
                  {active && <Check className="w-2.5 h-2.5 shrink-0" />}
                  <span>{check.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Live-Rewritten AI Studio Monospace Prompt Output */}
      <div className="flex-1 min-h-[160px] flex flex-col bg-[#09090B] overflow-hidden">
        <div className="px-3.5 py-2 border-b border-[#27272A] bg-[#111113]/50 flex items-center justify-between text-[11px] font-mono tabular-nums text-[#71717A]">
          <span>Rewritten AI Studio Prompt</span>
          <span>
            {lineCount} lines · {charCount} chars
          </span>
        </div>
        <pre className="flex-1 overflow-y-auto p-3.5 text-[11.5px] font-mono text-[#E4E4E7] whitespace-pre-wrap break-words leading-relaxed select-text">
          {assembledPrompt}
        </pre>
      </div>

      {/* Primary Action Footer */}
      <div className="p-3 border-t border-[#27272A] bg-[#111113] flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={handleCopy}
          className="flex-1 inline-flex items-center justify-center gap-1.5 h-9 px-3 rounded-md bg-[#F59E0B] hover:bg-[#D97706] text-[#09090B] text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAFAFA]"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>Copied Prompt</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy Prompt</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleDownloadDesignMd}
          aria-label="Download adapted DESIGN.md file"
          className="inline-flex items-center justify-center gap-1.5 h-9 px-3 rounded-md bg-[#18181B] hover:bg-[#27272A] border border-[#27272A] text-[#FAFAFA] text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
        >
          <Download className="w-3.5 h-3.5 text-[#A1A1AA]" />
          <span>Download DESIGN.md</span>
        </button>
      </div>
    </aside>
  );
}
