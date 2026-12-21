import {ChevronDown} from 'lucide-react';
import {useState} from 'react';
import {FAQ_ITEMS} from '../data/catalog';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-[#26262B]"
    >
      <div className="text-center space-y-2 mb-10">
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F4F4F5]">
          Questions people ask
        </h2>
        <p className="text-sm text-[#A1A1AA]">
          Everything about adding repos on GitHub, narrative rework rules, and
          Cloudflare Pages deployment.
        </p>
      </div>

      <div className="space-y-2.5">
        {FAQ_ITEMS.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className="rounded-xl bg-[#131316] border border-[#26262B] overflow-hidden"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#1C1C21]/70 transition-colors cursor-pointer"
              >
                <span className="text-sm font-medium text-[#F4F4F5]">
                  {item.question}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-[#A1A1AA] shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-[#C26D44]' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-5 pb-4 pt-0 text-xs sm:text-sm text-[#A1A1AA] leading-relaxed border-t border-[#26262B]/60">
                  <div className="pt-3">{item.answer}</div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
