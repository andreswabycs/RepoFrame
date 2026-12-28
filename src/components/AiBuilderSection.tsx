import {
  ArrowRight,
  Check,
  Copy,
  Lock,
  Sparkles,
} from 'lucide-react';
import {useMemo, useState} from 'react';
import {
  buildBusinessRemixPrompt,
  matchTemplatesForBusiness,
} from '../data/showcaseCards';
import {
  SecurityDefaults,
  showcaseItemToRepoSpec,
} from '../lib/promptUpgrade';
import {BusinessBrief, ShowcaseItem, StyleMood} from '../types/repo';
import {copyPlainText, sanitizeUserInput} from '../utils/sanitize';
import {VividCardArt} from './VividCardArt';
import {WeakVsStrongPanel} from './WeakVsStrongPanel';

interface AiBuilderSectionProps {
  brief: BusinessBrief;
  onBriefChange: (next: BusinessBrief) => void;
  selectedTemplateId: string | null;
  onSelectTemplateId: (id: string) => void;
  securityDefaults: SecurityDefaults;
  onSecurityChange: (next: SecurityDefaults) => void;
  hasGeneratedRemix: boolean;
  onGenerateRemix: () => void;
  onOpenCheckout: (planId: 'builder' | 'pro-yearly' | 'lifetime') => void;
  onNotify: (message: string) => void;
}

const STYLE_MOODS: StyleMood[] = [
  'Bold Poster',
  'Editorial Light',
  'Obsidian SaaS',
  'Spatial 3D',
];

export function AiBuilderSection({
  brief,
  onBriefChange,
  selectedTemplateId,
  onSelectTemplateId,
  securityDefaults,
  onSecurityChange,
  hasGeneratedRemix,
  onGenerateRemix,
  onOpenCheckout,
  onNotify,
}: AiBuilderSectionProps) {
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const matchedTemplates = useMemo<ShowcaseItem[]>(
    () => matchTemplatesForBusiness(brief),
    [brief],
  );

  const activeTemplate = useMemo<ShowcaseItem>(() => {
    if (selectedTemplateId) {
      const hit = matchedTemplates.find((t) => t.id === selectedTemplateId);
      if (hit) return hit;
    }
    return matchedTemplates[0];
  }, [matchedTemplates, selectedTemplateId]);

  const remixPrompt = useMemo(
    () => buildBusinessRemixPrompt(activeTemplate, brief),
    [activeTemplate, brief],
  );

  const displayBusinessName =
    sanitizeUserInput(brief.businessName, 48).trim() || activeTemplate.title;
  const displaySubtitle =
    sanitizeUserInput(brief.whatItDoes, 120).trim() || activeTemplate.subtitle;

  const handleCopyPrompt = async () => {
    await copyPlainText(remixPrompt);
    setCopiedPrompt(true);
    onNotify(`Copied tailored prompt for ${displayBusinessName}`);
    setTimeout(() => setCopiedPrompt(false), 1800);
  };

  return (
    <section
      id="ai-builder"
      className="relative w-full min-h-[85vh] py-28 bg-white dark:bg-[#0D0D11] border-t border-zinc-200 dark:border-[#24242C] scroll-mt-14 transition-colors overflow-hidden"
    >
      {/* Subtle ambient copper radial */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-1/4 w-[540px] h-[340px] rounded-full bg-[#C26D44]/8 dark:bg-[#C26D44]/12 blur-[120px]"
      />

      <div className="relative max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-[#C26D44]">
              AI Builder
            </span>
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide bg-[#C26D44]/12 text-[#C26D44]">
              New
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.04em] leading-[1.05] text-zinc-950 dark:text-[#FAFAFA]">
            Put your business inside a proven visual system.
          </h2>
          <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-zinc-600 dark:text-[#A1A1AA]">
            Tell us what you are building and pick a mood. RepoFrame ranks the top three live systems, rewrites the layout narrative, and outputs a clean copy-paste prompt with DESIGN.md tokens and security hygiene.
          </p>
        </div>

        {/* Form + Auto-Matched 3 Templates */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Structured Brief Form */}
          <div className="lg:col-span-5 rounded-2xl border border-zinc-200 dark:border-[#24242C] bg-zinc-50 dark:bg-[#121216] p-6 sm:p-7 space-y-5">
            <div>
              <label
                htmlFor="builder-name"
                className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-[#A1A1AA] mb-2"
              >
                Business / App Name
              </label>
              <input
                id="builder-name"
                type="text"
                maxLength={80}
                value={brief.businessName}
                onChange={(e) =>
                  onBriefChange({
                    ...brief,
                    businessName: sanitizeUserInput(e.target.value, 80),
                  })
                }
                placeholder="e.g. Sunroom Pilates, LedgerFlow, Orbit CAD"
                className="w-full h-11 px-3.5 rounded-xl bg-white dark:bg-[#0A0A0C] border border-zinc-200 dark:border-[#2A2A34] text-sm text-zinc-950 dark:text-[#FAFAFA] placeholder:text-zinc-400 dark:placeholder:text-[#52525B] focus:outline-none focus:border-[#C26D44] transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="builder-does"
                className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-[#A1A1AA] mb-2"
              >
                What it does
              </label>
              <textarea
                id="builder-does"
                rows={3}
                maxLength={260}
                value={brief.whatItDoes}
                onChange={(e) =>
                  onBriefChange({
                    ...brief,
                    whatItDoes: sanitizeUserInput(e.target.value, 260),
                  })
                }
                placeholder="e.g. A boutique Pilates studio in Austin offering reformer classes and morning espresso bar."
                className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-[#0A0A0C] border border-zinc-200 dark:border-[#2A2A34] text-sm text-zinc-950 dark:text-[#FAFAFA] placeholder:text-zinc-400 dark:placeholder:text-[#52525B] focus:outline-none focus:border-[#C26D44] transition-colors resize-none"
              />
            </div>

            <div>
              <label
                htmlFor="builder-audience"
                className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-[#A1A1AA] mb-2"
              >
                Audience
              </label>
              <input
                id="builder-audience"
                type="text"
                maxLength={120}
                value={brief.audience}
                onChange={(e) =>
                  onBriefChange({
                    ...brief,
                    audience: sanitizeUserInput(e.target.value, 120),
                  })
                }
                placeholder="e.g. Design-conscious founders, indie hackers, local members"
                className="w-full h-11 px-3.5 rounded-xl bg-white dark:bg-[#0A0A0C] border border-zinc-200 dark:border-[#2A2A34] text-sm text-zinc-950 dark:text-[#FAFAFA] placeholder:text-zinc-400 dark:placeholder:text-[#52525B] focus:outline-none focus:border-[#C26D44] transition-colors"
              />
            </div>

            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-[#A1A1AA] mb-2">
                Style Mood
              </span>
              <div className="grid grid-cols-2 gap-2">
                {STYLE_MOODS.map((mood) => {
                  const active = brief.styleMood === mood;
                  return (
                    <button
                      key={mood}
                      type="button"
                      onClick={() => onBriefChange({...brief, styleMood: mood})}
                      aria-pressed={active}
                      className={`h-10 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                        active
                          ? 'bg-zinc-950 text-white border-zinc-950 dark:bg-[#FAFAFA] dark:text-[#0A0A0C] dark:border-[#FAFAFA]'
                          : 'bg-white dark:bg-[#0A0A0C] text-zinc-600 dark:text-[#A1A1AA] border-zinc-200 dark:border-[#2A2A34] hover:border-zinc-400 dark:hover:border-[#3F3F4A]'
                      }`}
                    >
                      {mood}
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              type="button"
              onClick={onGenerateRemix}
              className="w-full h-12 rounded-full bg-[#C26D44] hover:bg-[#B05E36] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-lg shadow-[#C26D44]/20"
            >
              <Sparkles className="w-4 h-4" />
              <span>Put My Business in This Template</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Right: Top 3 Auto-Matched Templates */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-[#A1A1AA]">
                Top 3 matched systems for your brief
              </span>
              <span className="font-mono text-[11px] text-zinc-400 dark:text-[#71717A]">
                Auto-ranked
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {matchedTemplates.map((tpl, index) => {
                const selected = tpl.id === activeTemplate.id;
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => onSelectTemplateId(tpl.id)}
                    aria-pressed={selected}
                    className={`group text-left rounded-2xl overflow-hidden border transition-all cursor-pointer bg-white dark:bg-[#121216] ${
                      selected
                        ? 'border-[#C26D44] ring-2 ring-[#C26D44]/25'
                        : 'border-zinc-200 dark:border-[#24242C] hover:border-zinc-400 dark:hover:border-[#3F3F4A]'
                    }`}
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-zinc-100 dark:bg-[#1A1A20]">
                      <VividCardArt item={tpl} />
                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-black/75 text-white backdrop-blur-sm">
                        #{index + 1} Match
                      </span>
                    </div>
                    <div className="p-3.5">
                      <p className="text-xs font-semibold text-zinc-950 dark:text-[#FAFAFA] truncate">
                        {tpl.title}
                      </p>
                      <p className="mt-0.5 text-[11px] text-zinc-500 dark:text-[#A1A1AA] truncate">
                        {tpl.mood}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Quick status card when user hasn't clicked Generate yet */}
            {!hasGeneratedRemix && (
              <div className="rounded-2xl border border-dashed border-zinc-300 dark:border-[#2A2A34] bg-zinc-50/70 dark:bg-[#121216]/60 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-zinc-900 dark:text-[#FAFAFA]">
                    Selected: {activeTemplate.title}
                  </p>
                  <p className="mt-1 text-xs text-zinc-500 dark:text-[#A1A1AA]">
                    Click &ldquo;Put My Business in This Template&rdquo; to preview your live split layout and generate your structured AI prompt.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onGenerateRemix}
                  className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full text-xs font-semibold bg-zinc-950 text-white dark:bg-[#FAFAFA] dark:text-[#0A0A0C] hover:opacity-90 transition-opacity shrink-0 cursor-pointer"
                >
                  <span>Build preview</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Always-live Weak vs. Strong Instant Upgrade powered by buildWeakVsStrongUpgrade */}
        <div className="mt-8">
          <WeakVsStrongPanel
            repo={showcaseItemToRepoSpec(activeTemplate)}
            narrative={{
              productName: displayBusinessName,
              businessSummary: displaySubtitle,
              audience: brief.audience || undefined,
              mood: brief.styleMood,
            }}
            security={securityDefaults}
            onSecurityChange={onSecurityChange}
            onNotify={onNotify}
          />
        </div>

        {/* Split Output: Live Rewritten Preview (Left) + Structured Prompt (Right) */}
        {hasGeneratedRemix && (
          <div className="mt-10 rounded-3xl border border-zinc-200 dark:border-[#24242C] bg-zinc-50 dark:bg-[#121216] overflow-hidden">
            <div className="px-5 py-3.5 border-b border-zinc-200 dark:border-[#24242C] flex flex-wrap items-center justify-between gap-3 bg-white dark:bg-[#16161C]">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#C26D44]" />
                <span className="text-sm font-semibold text-zinc-950 dark:text-[#FAFAFA]">
                  Live Remix — {displayBusinessName}
                </span>
                <span className="hidden sm:inline-flex text-xs text-zinc-400 dark:text-[#71717A]">
                  using {activeTemplate.title}
                </span>
              </div>
              <button
                type="button"
                onClick={handleCopyPrompt}
                className="inline-flex items-center gap-1.5 h-8 px-3.5 rounded-full text-xs font-semibold bg-zinc-950 text-white dark:bg-[#FAFAFA] dark:text-[#0A0A0C] hover:opacity-90 transition-opacity cursor-pointer"
              >
                {copiedPrompt ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Copied prompt</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy paste-ready prompt</span>
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Left: Live adapted visual preview */}
              <div className="p-5 sm:p-6 border-b lg:border-b-0 lg:border-r border-zinc-200 dark:border-[#24242C] flex flex-col">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500 dark:text-[#A1A1AA] mb-3">
                  Adapted Hero Preview
                </span>
                <div className="relative flex-1 min-h-[280px] aspect-[16/10] rounded-2xl overflow-hidden border border-zinc-200 dark:border-[#2A2A34]">
                  <VividCardArt
                    item={activeTemplate}
                    interactive
                    customHeadline={displayBusinessName}
                    customSubtitle={displaySubtitle}
                  />
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {activeTemplate.repoRef.swatches.map((hex) => (
                    <span
                      key={hex}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-zinc-200 dark:border-[#2A2A34] bg-white dark:bg-[#0A0A0C] font-mono text-[11px] text-zinc-700 dark:text-[#D4D4D8]"
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full border border-black/15"
                        style={{backgroundColor: hex}}
                      />
                      {hex}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right: Copy-paste prompt code */}
              <div className="p-5 sm:p-6 flex flex-col bg-zinc-950 text-zinc-100">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                    Structured Prompt + DESIGN.md
                  </span>
                  <span className="font-mono text-[11px] text-emerald-400">
                    Security rules included
                  </span>
                </div>
                <pre className="flex-1 max-h-[360px] overflow-auto rounded-xl border border-zinc-800 bg-[#0A0A0C] p-4 font-mono text-[12px] leading-relaxed text-zinc-200 whitespace-pre-wrap break-words">
                  {remixPrompt}
                </pre>
              </div>
            </div>

            {/* Locked upgrade CTA banner */}
            <div className="px-5 py-4 border-t border-zinc-200 dark:border-[#24242C] bg-[#0A0A0C] text-[#FAFAFA] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 text-sm">
                <Lock className="w-4 h-4 text-[#F59E0B] shrink-0" />
                <span>
                  Unlock unlimited AI business remixes with the{' '}
                  <strong className="font-semibold text-white">Builder plan</strong>{' '}
                  — $15/mo
                </span>
              </div>
              <button
                type="button"
                onClick={() => onOpenCheckout('builder')}
                className="inline-flex items-center justify-center gap-1.5 h-9 px-4 rounded-full text-xs font-semibold bg-[#FAFAFA] text-[#0A0A0C] hover:bg-zinc-200 transition-colors shrink-0 cursor-pointer"
              >
                <span>Upgrade to Builder</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
