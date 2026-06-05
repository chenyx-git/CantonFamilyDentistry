'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { testimonials } from '@/lib/content';
import { Reveal } from '@/components/primitives/reveal';

export function Stories() {
  const [i, setI] = useState(0);
  const t = testimonials[i];
  const total = testimonials.length;

  return (
    <section id="stories" className="relative bg-ink text-ivory py-28 md:py-40 overflow-hidden">
      <div className="container-edge">
        <div className="grid gap-10 md:grid-cols-12 items-end">
          <div className="md:col-span-7">
            <Reveal>
              <p className="eyebrow !text-ivory/60 before:!bg-ivory/30">From our patients</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="display-2 mt-6 text-balance">
                Words from the people<br />
                <span className="italic font-light text-mint">we see twice a year.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="md:col-span-5 flex md:justify-end items-center gap-3 text-ivory/70">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, idx) => (
                <Star key={idx} />
              ))}
            </div>
            <span className="text-sm">Verified Google reviews</span>
          </Reveal>
        </div>

        <div className="mt-16 grid md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-9">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={i}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="font-display tracking-tightest leading-[1.05] text-balance"
                style={{ fontSize: 'clamp(2rem, 5vw, 4rem)' }}
              >
                <span className="text-ivory/30 mr-2">"</span>
                {t.quote}
                <span className="text-ivory/30 ml-2">"</span>
              </motion.blockquote>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.div
                key={i + '-meta'}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mt-10 flex items-center gap-4"
              >
                <div className="h-12 w-12 rounded-full bg-mint-600 grid place-items-center font-display text-ivory">
                  {t.name.split(' ')[0][0]}
                </div>
                <div>
                  <p className="font-medium">{t.name}</p>
                  <p className="text-xs text-ivory/55 mt-0.5">{t.detail}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="md:col-span-3 flex md:flex-col gap-3 items-start md:items-end justify-between md:justify-start">
            <div className="text-2xs tabular-nums tracking-[0.22em] text-ivory/55">
              {String(i + 1).padStart(2, '0')} <span className="mx-1">/</span> {String(total).padStart(2, '0')}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setI((i - 1 + total) % total)}
                aria-label="Previous"
                className="h-12 w-12 rounded-full border border-ivory/20 grid place-items-center hover:bg-ivory hover:text-ink transition-colors"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M19 12H5M11 18l-6-6 6-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <button
                onClick={() => setI((i + 1) % total)}
                aria-label="Next"
                className="h-12 w-12 rounded-full border border-ivory/20 grid place-items-center hover:bg-ivory hover:text-ink transition-colors"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div aria-hidden className="pointer-events-none absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-mint-600/30 blur-3xl" />
    </section>
  );
}

function Star() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="#C9A961">
      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
    </svg>
  );
}
