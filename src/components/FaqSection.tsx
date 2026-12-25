import {ChevronDown} from 'lucide-react';
import {useState} from 'react';
import {COMMERCIAL_FAQ_ITEMS} from '../data/showcaseCards';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(
    COMMERCIAL_FAQ_ITEMS[0]?.id ?? null,
  );

  return (
    <section
      id="faq"
      className="w-full py-24 bg-[#F8F8FA] dark:bg-[#0A0A0C] border-t border-zinc-200 dark:border-[#24242C] transition-colors"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <span className="font-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-[#C26D44]">
            FAQ
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.04em] leading-tight text-zinc-950 dark:text-[#FAFAFA]">
            Common questions
          </h2>
        </div>

        <div className="divide-y divide-zinc-200 dark:divide-[#24242C] border-y border-zinc-200 dark:border-[#24242C]">
          {COMMERCIAL_FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <span className="font-display text-base sm:text-[17px] font-semibold tracking-tight text-zinc-950 dark:text-[#FAFAFA] group-hover:text-[#C26D44] transition-colors">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 text-zinc-500 dark:text-[#A1A1AA] transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#C26D44]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="pb-5 text-sm leading-relaxed text-zinc-600 dark:text-[#A1A1AA] max-w-2xl">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
