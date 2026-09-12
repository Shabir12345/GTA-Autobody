import { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './Reveal';
import { FAQS } from '../data';

export const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="faq" aria-labelledby="faq-heading" className="relative overflow-hidden bg-black py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full
                   bg-orange-500/5 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading id="faq-heading" badge="Questions" title="Things people _ask us._" center />

        <div className="mt-20 space-y-4">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `${baseId}-panel-${idx}`;
            const buttonId = `${baseId}-button-${idx}`;

            return (
              <Reveal
                key={item.q}
                delay={idx * 60}
                className={`overflow-hidden rounded-3xl border transition-colors duration-500 ${
                  isOpen
                    ? 'border-orange-500/30 bg-zinc-900/40 shadow-2xl backdrop-blur-xl'
                    : 'border-zinc-900 bg-zinc-950/30 hover:border-zinc-800'
                }`}
              >
                <h3>
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="group/btn flex w-full items-center justify-between gap-6 p-8 text-left"
                  >
                    <span
                      className={`text-lg font-bold tracking-tight transition-colors duration-300 ${
                        isOpen ? 'text-orange-500' : 'text-zinc-200 group-hover/btn:text-white'
                      }`}
                    >
                      {item.q}
                    </span>
                    <span
                      className={`shrink-0 rounded-full p-2 transition-all duration-500 ${
                        isOpen
                          ? 'rotate-180 bg-orange-500/20'
                          : 'bg-zinc-900 group-hover/btn:bg-zinc-800'
                      }`}
                    >
                      <ChevronDown
                        className={`h-4 w-4 transition-colors ${
                          isOpen ? 'text-orange-500' : 'text-zinc-400'
                        }`}
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                </h3>

                {/*
                  Animated with grid-template-rows 0fr -> 1fr, which eases to the
                  content's natural height without measuring it in JS. The panel
                  stays in the DOM so its text is always indexable, and `inert`
                  keeps a collapsed answer out of the accessibility tree and the
                  tab order without hiding it from crawlers.
                */}
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  data-open={isOpen}
                  inert={!isOpen}
                  className="accordion-panel"
                >
                  <div>
                    <div className="border-t border-zinc-900/50 px-8 pb-8 pt-8">
                      <p className="max-w-2xl text-sm font-light leading-relaxed text-zinc-300">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
