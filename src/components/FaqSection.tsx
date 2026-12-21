import {ChevronDown} from 'lucide-react';
import {useState} from 'react';
import {FAQ_ITEMS} from '../data/catalog';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  return (
    <section
      id="faq"
      className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
    >
      <div className="text-center space-y-2 mb-10">
        <p className="text-xs font-mono text-[#C26D44]">Questions</p>
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-zinc-950 dark:text-[#FAFAFA]">
          Frequently asked questions
        </h2>
      </div>

      <div className="space-y-2.5">
        {FAQ_ITEMS.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className="rounded-xl border border-zinc-200 dark:border-[#24242C] bg-white dark:bg-[#121216] overflow-hidden transition-colors"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
              >
                <span className="font-display text-sm font-semibold text-zinc-950 dark:text-[#FAFAFA]">
                  {item.question}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-zinc-500 dark:text-[#A1A1AA] shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-[#C26D44]' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-5 pb-4 text-xs sm:text-sm text-zinc-600 dark:text-[#A1A1AA] leading-relaxed border-t border-zinc-100 dark:border-[#24242C] pt-3">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
