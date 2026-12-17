import {
  BookmarkPlus,
  Check,
  Copy,
  Download,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import {useMemo, useState} from 'react';
import {SECURITY_CHECKLIST, TARGET_STACKS} from '../data/catalog';
import {
  CatalogItem,
  ProjectPreset,
  PromptMode,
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
  item: CatalogItem;
  stackId: TargetStackId;
  onStackChange: (next: TargetStackId) => void;
  mode: PromptMode;
  onModeChange: (next: PromptMode) => void;
  securityIds: SecurityCheckId[];
  onToggleSecurity: (id: SecurityCheckId) => void;
  projectBrief: string;
  onProjectBriefChange: (next: string) => void;
  presets: ProjectPreset[];
  onSavePreset: (name: string) => void;
  onLoadPreset: (preset: ProjectPreset) => void;
  onDeletePreset: (id: string) => void;
}

export function PromptBuilderPane({
  item,
  stackId,
  onStackChange,
  mode,
  onModeChange,
  securityIds,
  onToggleSecurity,
  projectBrief,
  onProjectBriefChange,
  presets,
  onSavePreset,
  onLoadPreset,
  onDeletePreset,
}: PromptBuilderPaneProps) {
  const [copied, setCopied] = useState(false);
  const [presetName, setPresetName] = useState('');
  const [showPresetForm, setShowPresetForm] = useState(false);

  const assembledPrompt = useMemo(
    () =>
      assembleStudioPrompt({
        item,
        stackId,
        mode,
        securityIds,
        projectBrief,
      }),
    [item, stackId, mode, securityIds, projectBrief],
  );

  const handleCopy = async () => {
    const ok = await copyPlainText(assembledPrompt);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleDownload = () => {
    const suffix =
      mode === 'design-md'
        ? 'DESIGN'
        : mode === 'system-instruction'
          ? 'system-instruction'
          : 'ai-studio-prompt';
    downloadMarkdownFile(`${item.id}-${suffix}`, assembledPrompt);
  };

  const handleSavePresetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = sanitizeUserInput(presetName, 40).trim();
    if (!cleaned) return;
    onSavePreset(cleaned);
    setPresetName('');
    setShowPresetForm(false);
  };

  const charCount = assembledPrompt.length;
  const lineCount = assembledPrompt.split('\n').length;

  return (
    <aside className="flex flex-col h-full bg-[#111113] text-[#FAFAFA] min-w-0">
      {/* Header + Presets trigger */}
      <div className="px-3.5 pt-3 pb-2.5 border-b border-[#27272A] space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-xs font-semibold tracking-tight text-[#FAFAFA]">
            AI Studio Prompt Builder
          </h2>
          <button
            type="button"
            onClick={() => setShowPresetForm((v) => !v)}
            className="inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] font-medium text-[#A1A1AA] hover:text-[#FAFAFA] hover:bg-[#18181B] border border-transparent hover:border-[#27272A] transition-colors whitespace-nowrap shrink-0"
          >
            <BookmarkPlus className="w-3.5 h-3.5 text-[#F59E0B]" />
            <span>Save Preset</span>
          </button>
        </div>

        {/* Save Preset Form */}
        {showPresetForm && (
          <form
            onSubmit={handleSavePresetSubmit}
            className="flex items-center gap-1.5"
          >
            <input
              type="text"
              value={presetName}
              onChange={(e) => setPresetName(sanitizeUserInput(e.target.value, 40))}
              placeholder="Preset name (e.g. SaaS Dark)"
              aria-label="Custom preset name"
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

        {/* Saved Presets Strip */}
        {presets.length > 0 && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            {presets.map((preset) => (
              <div
                key={preset.id}
                className="inline-flex items-center rounded bg-[#09090B] border border-[#27272A] shrink-0"
              >
                <button
                  type="button"
                  onClick={() => onLoadPreset(preset)}
                  className="px-2 py-0.5 text-[11px] text-[#E4E4E7] hover:text-[#F59E0B] transition-colors whitespace-nowrap"
                >
                  {preset.name}
                </button>
                <button
                  type="button"
                  onClick={() => onDeletePreset(preset.id)}
                  aria-label={`Delete preset ${preset.name}`}
                  className="pr-1.5 pl-0.5 py-0.5 text-[#71717A] hover:text-[#FAFAFA]"
                >
                  <Trash2 className="w-2.5 h-2.5" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Target Stack Selector */}
        <div className="space-y-1.5">
          <div className="text-[11px] font-medium text-[#A1A1AA]">
            Target Stack
          </div>
          <div
            role="radiogroup"
            aria-label="Target deployment stack"
            className="grid grid-cols-3 gap-1 p-0.5 rounded-md bg-[#09090B] border border-[#27272A]"
          >
            {TARGET_STACKS.map((stack) => {
              const active = stackId === stack.id;
              return (
                <button
                  key={stack.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => onStackChange(stack.id)}
                  className={`px-2 py-1.5 rounded text-[11px] font-medium transition-colors truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] ${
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
        </div>

        {/* Mode Tabs */}
        <div className="space-y-1.5">
          <div className="text-[11px] font-medium text-[#A1A1AA]">
            Output Mode
          </div>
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
                  className={`px-2 py-1.5 rounded text-[11px] font-medium transition-colors truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] ${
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
        </div>

        {/* Security Checklist Injection Pills */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px]">
            <span className="inline-flex items-center gap-1 font-medium text-[#A1A1AA]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span>Security Guardrails</span>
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

        {/* Optional Project Brief Input */}
        <div className="space-y-1">
          <label
            htmlFor="project-brief-input"
            className="block text-[11px] font-medium text-[#A1A1AA]"
          >
            Project Context (Optional)
          </label>
          <input
            id="project-brief-input"
            type="text"
            value={projectBrief}
            onChange={(e) =>
              onProjectBriefChange(sanitizeUserInput(e.target.value, 240))
            }
            placeholder="e.g. Build an invoice tracker for freelance studios..."
            className="w-full h-8 px-2.5 rounded-md bg-[#09090B] border border-[#27272A] text-xs text-[#FAFAFA] placeholder:text-[#71717A] focus:outline-none focus:border-[#F59E0B]"
          />
        </div>
      </div>

      {/* Live Assembled Monospace Prompt Output */}
      <div className="flex-1 min-h-[220px] flex flex-col bg-[#09090B] overflow-hidden">
        <div className="px-3.5 py-2 border-b border-[#27272A] bg-[#111113]/50 flex items-center justify-between text-[11px] font-mono tabular-nums text-[#71717A]">
          <span>Assembled Output</span>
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
          className="flex-1 inline-flex items-center justify-center gap-1.5 h-9 px-4 rounded-md bg-[#F59E0B] hover:bg-[#D97706] text-[#09090B] text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAFAFA]"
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
          onClick={handleDownload}
          aria-label="Download assembled prompt as Markdown file"
          className="inline-flex items-center justify-center gap-1.5 h-9 px-3.5 rounded-md bg-[#18181B] hover:bg-[#27272A] border border-[#27272A] text-[#FAFAFA] text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B]"
        >
          <Download className="w-3.5 h-3.5 text-[#A1A1AA]" />
          <span>Download .md</span>
        </button>
      </div>
    </aside>
  );
}
