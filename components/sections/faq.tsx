'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { faqs } from '@/lib/content';
import { Reveal } from '@/components/primitives/reveal';

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative py-28 md:py-40 bg-ivory-200/60">
      <div className="container-edge">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Reveal><p className="eyebrow">Questions</p></Reveal>
            <Reveal delay={0.05}>
              <h2 className="display-2 mt-6 text-balance">
                The things people<br />
                <span className="italic font-light text-mint-600">usually ask first.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 text-ink/65 max-w-xs">
                Don't see your question? Liz answers the phones — call us anytime during office hours.
              </p>
            </Reveal>
          </div>

          <ul className="md:col-span-8 divide-y divide-ink/10 border-y border-ink/10">
            {faqs.map((f, i) => {
              const isOpen = open === i;
              return (
                <li key={f.q}>
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full flex items-start gap-6 py-7 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-display tabular-nums text-sm text-ink/40 mt-2">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="flex-1 font-display text-xl md:text-2xl tracking-tight">
                      {f.q}
                    </span>
                    <span
                      className={`mt-2 h-8 w-8 rounded-full grid place-items-center border transition-all duration-500 ${
                        isOpen
                          ? 'bg-ink text-ivory border-ink rotate-45'
                          : 'border-ink/20 text-ink/70'
                      }`}
                    >
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                        <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                      </svg>
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-7 pl-14 pr-12 text-ink/70 leading-relaxed max-w-2xl">
                          {f.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
