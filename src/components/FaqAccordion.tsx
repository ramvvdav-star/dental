import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#263442]/12 border-y border-[#263442]/12">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question} className="py-1">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full py-4 text-left flex items-center justify-between gap-4 text-[#142B45] hover:text-[#2A9D98] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2A9D98] rounded-md"
            >
              <span className="font-[Manrope] text-base sm:text-lg font-semibold leading-snug">
                {item.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-[#2A9D98] shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div className="pb-5 pr-8 text-sm sm:text-base text-[#263442]/85 leading-relaxed">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
