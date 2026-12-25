import {ArrowRight, Check} from 'lucide-react';
import {PRICING_TIERS} from '../data/showcaseCards';
import {PricingTier} from '../types/repo';

interface PricingSectionProps {
  onSelectTier: (tierId: PricingTier['id']) => void;
}

export function PricingSection({onSelectTier}: PricingSectionProps) {
  return (
    <section
      id="pricing"
      className="relative w-full py-28 bg-white dark:bg-[#0D0D11] border-t border-zinc-200 dark:border-[#24242C] scroll-mt-14 transition-colors"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <span className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-[#C26D44]">
            Pricing
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.04em] leading-[1.05] text-zinc-950 dark:text-[#FAFAFA]">
            Ship polished products without starting from blank pixels.
          </h2>
          <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-zinc-600 dark:text-[#A1A1AA]">
            Start free to browse live previews and starter tokens. Upgrade when you are ready for unlimited AI business remixes, client licenses, and MCP installs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 items-stretch">
          {PRICING_TIERS.map((tier) => {
            const isHighlighted = Boolean(tier.highlighted);
            const usedPercent = tier.seatProgress
              ? Math.round(
                  ((tier.seatProgress.total - tier.seatProgress.remaining) /
                    tier.seatProgress.total) *
                    100,
                )
              : 0;

            return (
              <div
                key={tier.id}
                className={`relative rounded-3xl p-6 sm:p-7 flex flex-col border transition-transform duration-200 hover:-translate-y-0.5 ${
                  isHighlighted
                    ? 'bg-zinc-950 text-[#FAFAFA] border-zinc-900 dark:bg-[#FAFAFA] dark:text-[#0A0A0C] dark:border-[#FAFAFA] shadow-2xl shadow-black/15 dark:shadow-black/40'
                    : 'bg-zinc-50 dark:bg-[#121216] text-zinc-950 dark:text-[#FAFAFA] border-zinc-200 dark:border-[#24242C]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-5">
                  <h3 className="font-display text-lg font-bold tracking-tight">
                    {tier.name}
                  </h3>
                  {tier.badge && (
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                        isHighlighted
                          ? 'bg-[#C26D44] text-white'
                          : tier.id === 'lifetime'
                            ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                            : 'bg-zinc-200 dark:bg-[#1F1F26] text-zinc-700 dark:text-[#D4D4D8]'
                      }`}
                    >
                      {tier.badge}
                    </span>
                  )}
                </div>

                <div className="flex items-baseline gap-1.5">
                  <span className="font-display text-4xl font-extrabold tracking-[-0.04em] tabular-nums">
                    {tier.price}
                  </span>
                  <span
                    className={`text-sm font-medium ${
                      isHighlighted
                        ? 'text-zinc-400 dark:text-zinc-600'
                        : 'text-zinc-500 dark:text-[#A1A1AA]'
                    }`}
                  >
                    {tier.period}
                  </span>
                  {tier.compareAt && (
                    <span className="ml-1.5 text-sm line-through text-zinc-400 dark:text-[#71717A] tabular-nums">
                      {tier.compareAt}
                    </span>
                  )}
                </div>

                <p
                  className={`mt-3 text-sm leading-relaxed ${
                    isHighlighted
                      ? 'text-zinc-300 dark:text-zinc-700'
                      : 'text-zinc-600 dark:text-[#A1A1AA]'
                  }`}
                >
                  {tier.tagline}
                </p>

                {tier.seatProgress && (
                  <div className="mt-5 p-3 rounded-xl bg-amber-500/10 border border-amber-500/25">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-amber-800 dark:text-amber-300 mb-1.5">
                      <span>{tier.seatProgress.label}</span>
                      <span className="font-mono tabular-nums">{usedPercent}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-amber-500/20 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-amber-500"
                        style={{width: `${usedPercent}%`}}
                      />
                    </div>
                  </div>
                )}

                <ul className="mt-6 space-y-2.5 flex-1">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-xs sm:text-[13px] leading-snug">
                      <Check
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          isHighlighted
                            ? 'text-[#F59E0B] dark:text-[#C26D44]'
                            : 'text-[#C26D44]'
                        }`}
                      />
                      <span
                        className={
                          isHighlighted
                            ? 'text-zinc-200 dark:text-zinc-800'
                            : 'text-zinc-700 dark:text-[#D4D4D8]'
                        }
                      >
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => onSelectTier(tier.id)}
                  className={`mt-7 w-full h-11 rounded-full text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                    isHighlighted
                      ? 'bg-[#FAFAFA] text-[#0A0A0C] hover:bg-zinc-200 dark:bg-[#0A0A0C] dark:text-[#FAFAFA] dark:hover:bg-zinc-800'
                      : 'bg-zinc-950 text-white hover:bg-zinc-800 dark:bg-[#FAFAFA] dark:text-[#0A0A0C] dark:hover:bg-zinc-200'
                  }`}
                >
                  <span>{tier.ctaLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
