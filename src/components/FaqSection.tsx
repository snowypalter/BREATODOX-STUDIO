import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { FAQ_ITEMS } from '../data/studioData';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleIndex = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="scroll-mt-20 border-b border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] bg-[#F0EFEA] dark:bg-[#0C0C10] transition-colors">
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#6D4EA6] dark:text-[#B39AE3]">
            Frequently Asked Questions
          </span>
          <h2 className="font-display text-balance-heading mt-2 text-3xl font-bold tracking-tight text-[#121118] dark:text-[#F0EFEA] sm:text-4xl">
            Everything you need to know before booking.
          </h2>
        </div>

        <div className="mt-12 space-y-4">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-2xl border border-[rgba(18,17,24,0.12)] dark:border-[rgba(240,239,234,0.14)] bg-white dark:bg-[#121118]"
              >
                <button
                  type="button"
                  onClick={() => toggleIndex(index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-display text-base font-bold text-[#121118] dark:text-[#F0EFEA] hover:bg-[#B39AE3]/10 transition-colors"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#6D4EA6] dark:text-[#B39AE3] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-[rgba(18,17,24,0.1)] dark:border-[rgba(240,239,234,0.1)] px-6 py-4 text-sm leading-relaxed text-[#4E4A5C] dark:text-[#C8C3D6]">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
