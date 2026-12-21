import {ArrowRight, Check} from 'lucide-react';
import {STACK_TEMPLATES} from '../data/catalog';
import {TargetStackId} from '../types/repo';

interface StackTierSectionProps {
  activeStackId: TargetStackId;
  onSelectStack: (id: TargetStackId) => void;
}

export function StackTierSection({
  activeStackId,
  onSelectStack,
}: StackTierSectionProps) {
  return (
    <section
      id="stacks"
      className="relative max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-zinc-200 dark:border-[#24242C] scroll-mt-14"
    >
      <div className="max-w-2xl mb-10 space-y-2">
        <p className="text-xs font-mono text-[#C26D44]">
          Composable stack templates
        </p>
        <h2
          className="font-display text-2xl sm:text-4xl font-bold tracking-[-0.03em] text-zinc-950 dark:text-[#FAFAFA]"
          style={{textWrap: 'balance'}}
        >
          Pair any visual template with a production-ready stack.
        </h2>
        <p className="text-sm sm:text-base text-[#A1A1AA]">
          Choose your deployment target inside the Narrative Remixer. Security
          defaults auto-inject when upgrading to Full SaaS.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {STACK_TEMPLATES.map((stack) => {
          const isHighlighted = Boolean(stack.highlighted);
          const isSelected = activeStackId === stack.id;

          return (
            <div
              key={stack.id}
              className={`rounded-2xl p-6 flex flex-col justify-between border transition-colors ${
                isHighlighted
                  ? 'bg-[#FFFFFF] text-[#0A0A0C] border-zinc-300 dark:border-white shadow-xl'
                  : 'bg-white dark:bg-[#121216] text-zinc-950 dark:text-[#FAFAFA] border-zinc-200 dark:border-[#24242C]'
              }`}
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium ${
                      isHighlighted
                        ? 'bg-[#0A0A0C] text-[#FFFFFF]'
                        : 'bg-zinc-100 dark:bg-[#1A1A20] text-zinc-600 dark:text-[#A1A1AA] border border-zinc-200 dark:border-[#2E2E38]'
                    }`}
                  >
                    {stack.badge}
                  </span>
                  <span
                    className={`font-mono text-xs tabular-nums font-medium ${
                      isHighlighted ? 'text-zinc-600' : 'text-zinc-500 dark:text-[#A1A1AA]'
                    }`}
                  >
                    {stack.costLabel}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-xl font-bold tracking-tight">
                    {stack.label}
                  </h3>
                  <p
                    className={`text-xs font-mono mt-1 ${
                      isHighlighted ? 'text-zinc-600' : 'text-[#C26D44]'
                    }`}
                  >
                    {stack.stackProfile}
                  </p>
                  <p
                    className={`text-sm mt-3 leading-relaxed ${
                      isHighlighted ? 'text-zinc-700' : 'text-zinc-600 dark:text-[#A1A1AA]'
                    }`}
                  >
                    {stack.description}
                  </p>
                </div>

                <ul className="space-y-2.5 pt-2">
                  {stack.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-xs">
                      <Check
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          isHighlighted ? 'text-[#0A0A0C]' : 'text-[#C26D44]'
                        }`}
                      />
                      <span
                        className={
                          isHighlighted
                            ? 'text-zinc-800'
                            : 'text-zinc-700 dark:text-[#D4D4D8]'
                        }
                      >
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectStack(stack.id)}
                className={`mt-8 w-full h-10 px-4 rounded-full text-xs font-semibold inline-flex items-center justify-center gap-2 transition-opacity cursor-pointer ${
                  isHighlighted
                    ? 'bg-[#0A0A0C] text-[#FFFFFF] hover:opacity-90'
                    : isSelected
                      ? 'bg-[#C26D44] text-white hover:opacity-90'
                      : 'bg-zinc-950 text-white dark:bg-[#18181D] dark:text-[#F4F4F5] dark:border dark:border-[#2E2E38] hover:opacity-90'
                }`}
              >
                <span>
                  {isSelected
                    ? `Active: Use ${stack.shortLabel}`
                    : `Select ${stack.shortLabel}`}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
