import {ArrowRight, Code2, Layers, Rocket, ShieldCheck} from 'lucide-react';
import {STACK_TEMPLATES} from '../data/catalog';
import {TargetStackId} from '../types/repo';

interface WorkflowSectionProps {
  activeStackId: TargetStackId;
  onSelectStackAndOpen: (stackId: TargetStackId) => void;
}

export function WorkflowSection({
  activeStackId,
  onSelectStackAndOpen,
}: WorkflowSectionProps) {
  const steps = [
    {
      index: '01',
      title: 'Pick Repo Template',
      detail: 'Select from 68 curated design systems, UI skills, game dev kits, 3D engines, and MCP bridges.',
      Icon: Layers,
    },
    {
      index: '02',
      title: 'Map Product Narrative',
      detail: 'Inject {{PRODUCT_NAME}}, core story, visual mood, and Keep vs. Adapt template rules.',
      Icon: Code2,
    },
    {
      index: '03',
      title: 'Copy Prompt',
      detail: 'Assemble a grounded Google AI Studio prompt with parameterized security defaults baked in.',
      Icon: ShieldCheck,
    },
    {
      index: '04',
      title: 'Ship on Cloudflare Pages',
      detail: 'Export DESIGN.md or push clean static TypeScript straight from GitHub to global edge.',
      Icon: Rocket,
    },
  ];

  return (
    <section
      id="workflow"
      className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-20 scroll-mt-16"
    >
      {/* Main Dark Glowing Workflow Container */}
      <div className="relative rounded-2xl border border-white/[0.08] bg-[#111114] overflow-hidden p-6 sm:p-10 lg:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 workflow-glow"
        />

        <div className="relative z-10 space-y-10">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-medium text-[#F59E0B]">
              From repository to shipped build
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#FAFAFA] [text-wrap:balance]">
              Built for rapid narrative-driven shipping.
            </h2>
            <p className="text-sm text-[#A1A1AA] leading-relaxed">
              Replace generic prompt guesswork with a repeatable four-step
              workflow versioned directly in GitHub.
            </p>
          </div>

          {/* Visual 4-Step Flow Diagram */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {steps.map(({index, title, detail, Icon}, idx) => (
              <div
                key={index}
                className="relative rounded-xl bg-[#08080A]/80 border border-white/[0.08] p-5 flex flex-col justify-between gap-4"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#18181B] border border-white/10 text-[#F59E0B]">
                    <Icon className="w-4 h-4" />
                  </span>
                  <span className="text-xs font-mono tabular-nums text-[#71717A]">
                    {index}
                  </span>
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-sm font-semibold text-[#FAFAFA]">
                    {title}
                  </h3>
                  <p className="text-xs text-[#A1A1AA] leading-relaxed">
                    {detail}
                  </p>
                </div>
                {idx < steps.length - 1 && (
                  <ArrowRight
                    aria-hidden="true"
                    className="hidden lg:block w-4 h-4 text-[#D97706]/60 absolute -right-3 top-1/2 -translate-y-1/2 z-20"
                  />
                )}
              </div>
            ))}
          </div>

          {/* Stack Profiles Strip */}
          <div className="pt-4 border-t border-white/[0.08] space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h3 className="text-xs font-semibold tracking-tight text-[#FAFAFA]">
                Reworkable stack profiles
              </h3>
              <span className="text-xs text-[#A1A1AA]">
                Choose a preset to launch the prompt builder
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {STACK_TEMPLATES.map((stack) => {
                const active = activeStackId === stack.id;
                return (
                  <button
                    key={stack.id}
                    type="button"
                    onClick={() => onSelectStackAndOpen(stack.id)}
                    className={`text-left rounded-xl p-5 border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#18181B]/90 border-[#D97706]/60'
                        : 'bg-[#08080A]/75 border-white/[0.08] hover:border-white/25'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-[#FAFAFA]">
                        {stack.label}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
                    </div>
                    <p className="mt-2 text-xs text-[#A1A1AA] leading-relaxed">
                      {stack.stackProfile}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
