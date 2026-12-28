import {Check, Copy, ShieldCheck, Sparkles, Zap} from 'lucide-react';
import {useMemo, useState} from 'react';
import {
  buildWeakVsStrongUpgrade,
  NarrativeContext,
  RepoTemplateSpec,
  SecurityDefaults,
} from '../lib/promptUpgrade';
import {copyPlainText} from '../utils/sanitize';

interface WeakVsStrongPanelProps {
  repo: RepoTemplateSpec;
  narrative: NarrativeContext;
  security: SecurityDefaults;
  onSecurityChange?: (next: SecurityDefaults) => void;
  onNotify: (message: string) => void;
  darkSurface?: boolean;
}

const SECURITY_OPTIONS: {key: keyof SecurityDefaults; label: string}[] = [
  {key: 'inputSanitization', label: 'Sanitize inputs'},
  {key: 'parameterizedSql', label: 'Parameterized SQL'},
  {key: 'uuidIsolation', label: 'UUID isolation'},
  {key: 'webhookVerification', label: 'Webhook verify'},
];

export function WeakVsStrongPanel({
  repo,
  narrative,
  security,
  onSecurityChange,
  onNotify,
  darkSurface = false,
}: WeakVsStrongPanelProps) {
  const [copiedStrong, setCopiedStrong] = useState(false);
  const [copiedSnap, setCopiedSnap] = useState(false);

  const upgrade = useMemo(
    () => buildWeakVsStrongUpgrade(repo, narrative, security),
    [repo, narrative, security],
  );

  const handleCopyStrong = async () => {
    await copyPlainText(upgrade.strongPrompt);
    setCopiedStrong(true);
    onNotify(`Copied Strong Prompt for ${upgrade.repoName}`);
    setTimeout(() => setCopiedStrong(false), 1800);
  };

  const handleCopySnap = async () => {
    await copyPlainText(upgrade.starterSnap);
    setCopiedSnap(true);
    onNotify(`Copied Starter Snap for ${upgrade.repoName}`);
    setTimeout(() => setCopiedSnap(false), 1800);
  };

  const frameClass = darkSurface
    ? 'border-[#24242C] bg-[#0E0E12] text-[#FAFAFA]'
    : 'border-zinc-200 dark:border-[#24242C] bg-white dark:bg-[#0E0E12] text-zinc-950 dark:text-[#FAFAFA]';

  const weakBoxClass = darkSurface
    ? 'border-[#24242C] bg-[#121216] text-[#A1A1AA]'
    : 'border-zinc-200 dark:border-[#24242C] bg-zinc-50 dark:bg-[#121216] text-zinc-600 dark:text-[#A1A1AA]';

  const strongBoxClass = darkSurface
    ? 'border-[#C26D44]/60 bg-[#151210] text-[#FAFAFA]'
    : 'border-[#C26D44]/55 bg-[#FFF8F5] dark:bg-[#151210] text-zinc-900 dark:text-[#FAFAFA]';

  return (
    <div className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${frameClass}`}>
      {/* Header + Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-[#F59E0B] shrink-0" />
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em]">
            Weak vs. Strong — Instant Upgrade
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopySnap}
            className={`inline-flex items-center gap-1.5 h-8 px-3 rounded-full text-[11px] font-semibold border transition-colors cursor-pointer ${
              darkSurface
                ? 'border-[#2A2A34] bg-[#16161C] text-[#E4E4E7] hover:border-[#C26D44]'
                : 'border-zinc-300 dark:border-[#2A2A34] bg-zinc-100 dark:bg-[#16161C] text-zinc-800 dark:text-[#E4E4E7] hover:border-[#C26D44]'
            }`}
          >
            {copiedSnap ? (
              <Check className="w-3 h-3 text-emerald-500" />
            ) : (
              <Copy className="w-3 h-3" />
            )}
            <span>{copiedSnap ? 'Copied Snap' : 'Copy Starter Snap'}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyStrong}
            className="inline-flex items-center gap-1.5 h-8 px-3.5 rounded-full text-[11px] font-semibold bg-[#C26D44] hover:bg-[#B05E36] text-white transition-colors cursor-pointer"
          >
            {copiedStrong ? (
              <Check className="w-3 h-3" />
            ) : (
              <Sparkles className="w-3 h-3" />
            )}
            <span>{copiedStrong ? 'Copied Strong' : 'Copy Strong Prompt'}</span>
          </button>
        </div>
      </div>

      {/* Before / After Comparison */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-3">
        <div className={`rounded-xl border p-3.5 space-y-2 ${weakBoxClass}`}>
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-rose-400">
              Weak (Generic AI Prompt)
            </span>
          </div>
          <p className="font-mono text-[12px] leading-relaxed line-through decoration-rose-400/50">
            {upgrade.weakPrompt}
          </p>
        </div>

        <div className={`rounded-xl border p-3.5 space-y-2 ${strongBoxClass}`}>
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#C26D44] dark:text-[#F59E0B]">
              Strong ({upgrade.repoName} Contract)
            </span>
          </div>
          <p className="font-mono text-[12px] leading-relaxed whitespace-pre-wrap break-words">
            {upgrade.strongPrompt}
          </p>
        </div>
      </div>

      {/* Starter Snap line */}
      <div
        className={`rounded-lg border px-3 py-2 font-mono text-[11px] leading-relaxed break-words ${
          darkSurface
            ? 'border-[#24242C] bg-[#0A0A0C] text-[#D4D4D8]'
            : 'border-zinc-200 dark:border-[#24242C] bg-zinc-100/80 dark:bg-[#0A0A0C] text-zinc-700 dark:text-[#D4D4D8]'
        }`}
      >
        <span className="text-[#C26D44] font-semibold mr-2">SNAP</span>
        {upgrade.starterSnap}
      </div>

      {/* Why it works + Security toggles */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pt-1">
        <ul className="space-y-1 text-[11px] leading-snug text-zinc-500 dark:text-[#A1A1AA]">
          {upgrade.whyItWorks.map((reason) => (
            <li key={reason} className="flex items-start gap-1.5">
              <span className="text-[#C26D44] font-bold">·</span>
              <span>{reason}</span>
            </li>
          ))}
        </ul>

        {onSecurityChange && (
          <div className="flex flex-wrap items-center gap-1.5 shrink-0">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 mr-0.5" />
            {SECURITY_OPTIONS.map((opt) => {
              const enabled = security[opt.key];
              return (
                <button
                  key={opt.key}
                  type="button"
                  aria-pressed={enabled}
                  onClick={() =>
                    onSecurityChange({
                      ...security,
                      [opt.key]: !enabled,
                    })
                  }
                  className={`px-2.5 py-1 rounded-full text-[10px] font-medium border transition-colors cursor-pointer ${
                    enabled
                      ? 'border-emerald-500/45 bg-emerald-500/12 text-emerald-600 dark:text-emerald-300'
                      : darkSurface
                        ? 'border-[#2A2A34] bg-[#141418] text-[#71717A]'
                        : 'border-zinc-200 dark:border-[#2A2A34] bg-zinc-50 dark:bg-[#141418] text-zinc-500 dark:text-[#71717A]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
