import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface FaqItem {
  q: string;
  a: string;
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-slate-200 border-y border-slate-200">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.q}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
            >
              <span className="text-base font-semibold text-[#102B50] group-hover:text-[#174A7E] transition-smooth">
                {item.q}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-slate-500 shrink-0 transition-smooth ${
                  isOpen ? 'rotate-180 text-[#D4A843]' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div className="pb-5 pr-8 text-sm sm:text-[15px] text-slate-600 leading-relaxed max-w-3xl">
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
