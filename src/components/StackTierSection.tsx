import {ArrowRight, Check, Minus} from 'lucide-react';
import {COMPARISON_ROWS, STACK_TEMPLATES} from '../data/catalog';
import {TargetStackId} from '../types/repo';

interface StackTierSectionProps {
  activeStackId: TargetStackId;
  onSelectStack: (stackId: TargetStackId) => void;
}

function renderCellValue(value: boolean | string) {
  if (value === true) {
    return (
      <span className="inline-flex items-center justify-center text-[#F4F4F5]">
        <Check className="w-4 h-4" />
        <span className="sr-only">Included</span>
      </span>
    );
  }
  if (value === false) {
    return (
      <span className="inline-flex items-center justify-center text-[#52525B]">
        <Minus className="w-4 h-4" />
        <span className="sr-only">Not included</span>
      </span>
    );
  }
  return (
    <span className="text-xs font-mono text-[#A1A1AA] whitespace-nowrap">
      {value}
    </span>
  );
}

export function StackTierSection({
  activeStackId,
  onSelectStack,
}: StackTierSectionProps) {
  const groups = ['Stack Layers', 'Security Defaults', 'Output Modes'] as const;

  return (
    <section
      id="stacks"
      className="relative max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-[#26262B] scroll-mt-16"
    >
      {/* Header */}
      <div className="max-w-2xl space-y-2.5 mb-12">
        <p className="text-xs font-mono text-[#C26D44]">
          Reworkable stack templates
        </p>
        <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#F4F4F5] [text-wrap:balance]">
          The whole stack, three blueprints.
        </h2>
        <p className="text-sm text-[#A1A1AA] leading-relaxed">
          Start static at zero cost, add local-first sync, or spin up a full
          multi-tenant SaaS with auto-injected security guardrails.
        </p>
      </div>

      {/* 3-Column Tier Strip (Full SaaS Stack inverted crisp white card) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch mb-20">
        {STACK_TEMPLATES.map((stack) => {
          const isHighlighted = Boolean(stack.highlighted);
          const isSelected = activeStackId === stack.id;

          return (
            <div
              key={stack.id}
              className={`rounded-2xl p-6 sm:p-7 border flex flex-col justify-between gap-6 transition-colors ${
                isHighlighted
                  ? 'bg-[#FFFFFF] text-[#0A0A0B] border-[#FFFFFF]'
                  : isSelected
                    ? 'bg-[#1C1C21] text-[#F4F4F5] border-[#C26D44]/70'
                    : 'bg-[#131316] text-[#F4F4F5] border-[#26262B]'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-xs font-mono font-medium ${
                      isHighlighted ? 'text-[#0A0A0B]/70' : 'text-[#A1A1AA]'
                    }`}
                  >
                    {stack.badge}
                  </span>
                  <span
                    className={`text-xs font-mono tabular-nums ${
                      isHighlighted ? 'text-[#C26D44] font-semibold' : 'text-[#C26D44]'
                    }`}
                  >
                    {stack.costLabel}
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl font-semibold tracking-tight">
                    {stack.label}
                  </h3>
                  <p
                    className={`mt-2 text-xs font-mono ${
                      isHighlighted ? 'text-[#0A0A0B]/75' : 'text-[#A1A1AA]'
                    }`}
                  >
                    {stack.stackProfile}
                  </p>
                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      isHighlighted ? 'text-[#0A0A0B]/80' : 'text-[#A1A1AA]'
                    }`}
                  >
                    {stack.description}
                  </p>
                </div>

                <ul
                  className={`space-y-2.5 pt-4 border-t text-xs ${
                    isHighlighted
                      ? 'border-[#0A0A0B]/10 text-[#0A0A0B]'
                      : 'border-[#26262B] text-[#E4E4E7]'
                  }`}
                >
                  {stack.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check
                        className={`w-3.5 h-3.5 mt-0.5 shrink-0 ${
                          isHighlighted ? 'text-[#0A0A0B]' : 'text-[#C26D44]'
                        }`}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectStack(stack.id)}
                className={`w-full inline-flex items-center justify-center gap-2 h-11 px-4 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  isHighlighted
                    ? 'bg-[#0A0A0B] text-[#FFFFFF] hover:bg-[#1C1C21]'
                    : 'bg-[#FFFFFF] text-[#0A0A0B] hover:bg-white/90'
                }`}
              >
                <span>
                  {isSelected
                    ? `Open with ${stack.shortLabel}`
                    : `Use ${stack.shortLabel}`}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>

      {/* Clean Hairline Feature Comparison Matrix */}
      <div className="space-y-5">
        <div>
          <h3 className="text-xl font-semibold tracking-tight text-[#F4F4F5]">
            Compare stack blueprints
          </h3>
          <p className="text-xs text-[#A1A1AA] mt-1">
            Stack layers, security defaults, and prompt output modes included in
            each template.
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-[#26262B] bg-[#131316]">
          <table className="w-full min-w-[640px] text-left border-collapse">
            <thead>
              <tr className="border-b border-[#26262B] text-xs">
                <th className="py-4 px-5 font-medium text-[#A1A1AA] w-[46%]">
                  Capability
                </th>
                <th className="py-4 px-4 font-semibold text-[#F4F4F5] text-center">
                  Static Showcase
                </th>
                <th className="py-4 px-4 font-semibold text-[#F4F4F5] text-center">
                  Interactive Builder
                </th>
                <th className="py-4 px-4 font-semibold text-[#C26D44] text-center">
                  Full SaaS Stack
                </th>
              </tr>
            </thead>
            <tbody>
              {groups.map((group) => (
                <FragmentRows key={group} group={group} />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function FragmentRows({group}: {group: (typeof COMPARISON_ROWS)[number]['group']}) {
  const rows = COMPARISON_ROWS.filter((r) => r.group === group);
  return (
    <>
      <tr className="bg-[#0A0A0B]/60 border-b border-[#26262B]">
        <td
          colSpan={4}
          className="py-2.5 px-5 text-[11px] font-mono text-[#A1A1AA]"
        >
          {group}
        </td>
      </tr>
      {rows.map((row) => (
        <tr
          key={row.feature}
          className="border-b border-[#26262B] last:border-b-0 hover:bg-[#1C1C21]/50 transition-colors"
        >
          <td className="py-3.5 px-5 text-xs text-[#F4F4F5]">{row.feature}</td>
          <td className="py-3.5 px-4 text-center">{renderCellValue(row.static)}</td>
          <td className="py-3.5 px-4 text-center">
            {renderCellValue(row.interactive)}
          </td>
          <td className="py-3.5 px-4 text-center">{renderCellValue(row.saas)}</td>
        </tr>
      ))}
    </>
  );
}
