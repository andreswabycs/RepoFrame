import {ArrowRight, Check, Code2, Layers, Sparkles} from 'lucide-react';
import {useState} from 'react';
import {CATALOG_REPOS} from '../data/catalog';
import {ProductNarrative} from '../types/repo';

interface WorkflowSectionProps {
  narrative: ProductNarrative;
  onOpenBuilder: () => void;
}

export function WorkflowSection({
  narrative,
  onOpenBuilder,
}: WorkflowSectionProps) {
  const [activeStep, setActiveStep] = useState<0 | 1 | 2>(1);
  const sampleRepo = CATALOG_REPOS[0];

  const steps = [
    {
      index: '01',
      title: 'Repo Template',
      desc: 'Select from 84 curated design systems, UI skills, animation engines, 3D stacks, and game MCPs.',
      Icon: Layers,
    },
    {
      index: '02',
      title: 'Narrative Injection',
      desc: 'Bind {{PRODUCT_NAME}}, {{NARRATIVE_ARC}}, {{VISUAL_MOOD}}, and Keep/Adapt rework rules.',
      Icon: Sparkles,
    },
    {
      index: '03',
      title: 'Ready AI Studio Prompt',
      desc: 'Copy a grounded prompt or download DESIGN.md with stack & security guardrails attached.',
      Icon: Code2,
    },
  ];

  const mockOutputs = [
    `// Source Selected\nrepo: "${sampleRepo.name}"\ncategory: "${sampleRepo.category}"\ntokens: {\n  bg: "${sampleRepo.tokens.bg}",\n  accent: "${sampleRepo.tokens.accent}",\n  radius: "${sampleRepo.tokens.radius}"\n}`,
    `// Live Slot Mapping\n{{PRODUCT_NAME}}  → "${narrative.productName || 'LedgerFlow'}"\n{{VISUAL_MOOD}}   → "${narrative.visualMood}"\n{{NARRATIVE_ARC}} → "${(narrative.narrativeArc || 'Studio invoicing clarity.').slice(0, 56)}..."\n{{STACK_PROFILE}} → "Cloudflare Pages + Workers + Supabase"`,
    `# AI Studio Build Prompt\nBuild ${narrative.productName || 'LedgerFlow'} by reworking ${sampleRepo.name}.\n- Keep 90% neutral surface restraint\n- Enforce parameterized SQL & UUID RLS\n- Export static bundle to Cloudflare Pages`,
  ];

  return (
    <section
      id="workflow"
      className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-[#26262B] scroll-mt-16"
    >
      <div className="relative rounded-2xl border border-[#26262B] bg-[#131316] overflow-hidden p-6 sm:p-10 lg:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 copper-backlight"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Step List */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-mono text-[#C26D44]">
                How RepoFrame works
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F4F4F5] [text-wrap:balance]">
                From repo template to prompt in three steps.
              </h2>
              <p className="text-sm text-[#A1A1AA] leading-relaxed">
                Repo Template → Narrative Injection → Ready AI Studio Prompt.
                Click any step to preview the transformation.
              </p>
            </div>

            <div className="space-y-2.5">
              {steps.map(({index, title, desc, Icon}, idx) => {
                const active = activeStep === idx;
                return (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setActiveStep(idx as 0 | 1 | 2)}
                    className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1C1C21] border-[#C26D44]/70'
                        : 'bg-[#0A0A0B]/70 border-[#26262B] hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`inline-flex items-center justify-center w-8 h-8 rounded-lg shrink-0 border ${
                          active
                            ? 'bg-[#C26D44]/20 border-[#C26D44]/50 text-[#FDBA74]'
                            : 'bg-[#131316] border-[#26262B] text-[#A1A1AA]'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono text-[#C26D44]">
                            {index}
                          </span>
                          <span className="text-sm font-semibold text-[#F4F4F5]">
                            {title}
                          </span>
                        </div>
                        <p className="text-xs text-[#A1A1AA] mt-1 leading-relaxed">
                          {desc}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onOpenBuilder}
              className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-[#FFFFFF] text-[#0A0A0B] hover:bg-white/90 text-xs font-semibold transition-colors cursor-pointer"
            >
              <span>Try the Narrative Rewriter</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Right: Sleek Narrative Slot Rewriter UI Mockup */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/15 bg-[#0A0A0B]/95 shadow-2xl overflow-hidden">
              <div className="px-4 py-3 border-b border-[#26262B] bg-[#131316] flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs font-mono text-[#A1A1AA]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#C26D44]" />
                  <span>narrative-rewriter.md</span>
                </div>
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#F4F4F5]">
                  <Check className="w-3.5 h-3.5 text-[#C26D44]" />
                  <span>Step 0{activeStep + 1}</span>
                </div>
              </div>

              <div className="p-5 sm:p-6 space-y-4">
                {/* Flow Breadcrumb */}
                <div className="flex items-center gap-2 text-[11px] font-mono flex-wrap">
                  {steps.map((s, i) => (
                    <span
                      key={s.index}
                      className="inline-flex items-center gap-2"
                    >
                      <span
                        className={
                          i === activeStep
                            ? 'text-[#FDBA74] font-semibold'
                            : 'text-[#71717A]'
                        }
                      >
                        {s.title}
                      </span>
                      {i < 2 && <span className="text-[#52525B]">→</span>}
                    </span>
                  ))}
                </div>

                <pre className="p-4 rounded-xl bg-[#131316] border border-[#26262B] text-xs font-mono text-[#F4F4F5] whitespace-pre-wrap leading-relaxed min-h-[168px] overflow-x-auto">
                  {mockOutputs[activeStep]}
                </pre>

                <div className="grid grid-cols-3 gap-2 text-[11px] font-mono">
                  <div className="p-2.5 rounded-lg bg-[#131316] border border-[#26262B] text-[#A1A1AA]">
                    <span className="block text-[10px] text-[#71717A]">
                      Catalog
                    </span>
                    <span className="text-[#F4F4F5] tabular-nums">84 repos</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#131316] border border-[#26262B] text-[#A1A1AA]">
                    <span className="block text-[10px] text-[#71717A]">
                      Security
                    </span>
                    <span className="text-[#F4F4F5]">RLS + SQL</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#131316] border border-[#26262B] text-[#A1A1AA]">
                    <span className="block text-[10px] text-[#71717A]">
                      Hosting
                    </span>
                    <span className="text-[#F4F4F5]">CF Pages</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
