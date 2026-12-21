import {ArrowRight} from 'lucide-react';
import {useState} from 'react';
import {ProductNarrative} from '../types/repo';

interface BeforeAfterSectionProps {
  narrative: ProductNarrative;
  onOpenRemixer: () => void;
}

export function BeforeAfterSection({
  narrative,
  onOpenRemixer,
}: BeforeAfterSectionProps) {
  const [tab, setTab] = useState<'before' | 'after'>('after');
  const product = narrative.productName?.trim() || 'LedgerFlow';

  return (
    <section
      id="how-it-works"
      className="w-full bg-[#F8F8FA] text-[#0A0A0C] border-y border-zinc-200 scroll-mt-14"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Pitch */}
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-mono font-medium text-[#9A3412]">
              Before vs. after prompt remix
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.035em] leading-[1.08] text-[#0A0A0C]"
              style={{textWrap: 'balance'}}
            >
              Why vague prompts produce generic apps.
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
              Generic requests force AI coding agents into purple gradients and
              template boxes. Gridcraft injects explicit color tokens, type
              voice, Keep/Adapt invariants, and security rules right into your
              clipboard.
            </p>

            {/* Interactive Tab Switcher */}
            <div
              role="tablist"
              aria-label="Prompt comparison toggle"
              className="inline-flex items-center p-1 rounded-full bg-zinc-200/80 border border-zinc-300"
            >
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'before'}
                onClick={() => setTab('before')}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  tab === 'before'
                    ? 'bg-[#0A0A0C] text-[#FAFAFA]'
                    : 'text-zinc-600 hover:text-[#0A0A0C]'
                }`}
              >
                Raw Vague Prompt
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'after'}
                onClick={() => setTab('after')}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  tab === 'after'
                    ? 'bg-[#0A0A0C] text-[#FAFAFA]'
                    : 'text-zinc-600 hover:text-[#0A0A0C]'
                }`}
              >
                Gridcraft DESIGN.md Prompt
              </button>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenRemixer}
                className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-[#0A0A0C] text-[#FAFAFA] hover:opacity-90 text-xs font-semibold transition-opacity cursor-pointer"
              >
                <span>Open Narrative Remixer</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Right Comparison Card */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-zinc-300 bg-white shadow-xl overflow-hidden">
              <div className="px-5 py-3 border-b border-zinc-200 bg-zinc-50 flex items-center justify-between text-xs font-mono">
                <span className="text-zinc-600">
                  {tab === 'before'
                    ? 'prompt_raw.txt'
                    : `${product.toLowerCase().replace(/[^a-z0-9]+/g, '-')}_DESIGN.md`}
                </span>
                <span
                  className={`font-semibold ${
                    tab === 'before' ? 'text-zinc-500' : 'text-[#9A3412]'
                  }`}
                >
                  {tab === 'before' ? 'Unstructured' : 'Art-Directed'}
                </span>
              </div>

              {tab === 'before' ? (
                <div className="p-6 sm:p-8 space-y-5">
                  <pre className="text-xs sm:text-sm font-mono text-zinc-700 whitespace-pre-wrap leading-relaxed">
{`"Make me a modern SaaS landing page for ${product}
with a cool hero, pricing section, and testimonials.
Use nice colors and make it look sleek and futuristic."`}
                  </pre>
                  <div className="pt-4 border-t border-zinc-200 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-zinc-600">
                    <div>
                      <div className="font-semibold text-zinc-900">Resulting Palette</div>
                      <p className="mt-0.5">Default purple/indigo gradient soup.</p>
                    </div>
                    <div>
                      <div className="font-semibold text-zinc-900">Typography</div>
                      <p className="mt-0.5">Flat hierarchy with crowded cards.</p>
                    </div>
                    <div>
                      <div className="font-semibold text-zinc-900">Security</div>
                      <p className="mt-0.5">No input hygiene or RLS guidance.</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-6 sm:p-8 space-y-5">
                  <pre className="text-xs sm:text-[13px] font-mono text-zinc-900 whitespace-pre-wrap leading-relaxed">
{`Build ${product} by reworking VoltAgent/awesome-design-md.

## Product Narrative
- Core Story: ${narrative.narrativeArc}
- Visual Mood: ${narrative.visualMood}

## Visual Tokens
- Canvas: #0A0A0C | Surface: #121216 | Border: #24242C
- Ink: #FAFAFA | Muted: #A1A1AA | Accent: #C26D44
- Display: Plus Jakarta Sans (-0.04em) | Body: Inter

## Keep vs. Adapt + Security Hygiene
- Keep crisp 1px hairline grids & high editorial contrast.
- Sanitize all inputs; enforce parameterized SQL & RLS.`}
                  </pre>
                  <div className="pt-4 border-t border-zinc-200 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                    <div>
                      <div className="font-semibold text-[#0A0A0C]">Resulting Palette</div>
                      <p className="mt-0.5 text-zinc-600">Locked obsidian &amp; copper contract.</p>
                    </div>
                    <div>
                      <div className="font-semibold text-[#0A0A0C]">Typography</div>
                      <p className="mt-0.5 text-zinc-600">Tight geometric display + tabular mono.</p>
                    </div>
                    <div>
                      <div className="font-semibold text-[#0A0A0C]">Security</div>
                      <p className="mt-0.5 text-zinc-600">Sanitized inputs, RLS &amp; webhook checks.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
