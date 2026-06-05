'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { services } from '@/lib/content';
import { Reveal } from '@/components/primitives/reveal';

export function Care() {
  const [active, setActive] = useState(0);
  const current = services[active];

  return (
    <section id="care" className="relative py-28 md:py-40">
      <div className="container-edge">
        <div className="grid gap-14 md:grid-cols-12 items-end">
          <div className="md:col-span-7">
            <Reveal>
              <p className="eyebrow">What we care for</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="display-2 mt-6 text-balance">
                Everyday dentistry,<br />
                <span className="italic font-light text-mint-600">handled carefully.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.15} className="md:col-span-5">
            <p className="text-ink/70 leading-relaxed">
              Cleanings to crowns, root canals to TMJ — most of what your mouth will ever need
              happens under one roof, with people who actually know you.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid md:grid-cols-12 gap-6 md:gap-10">
          <ul className="md:col-span-5 flex flex-col divide-y divide-ink/10 border-y border-ink/10">
            {services.map((s, i) => (
              <li key={s.group}>
                <button
                  onClick={() => setActive(i)}
                  className={`group w-full text-left py-5 md:py-7 flex items-center justify-between gap-6 transition-colors ${
                    i === active ? 'text-ink' : 'text-ink/55 hover:text-ink'
                  }`}
                >
                  <span className="font-display text-2xl md:text-3xl lg:text-4xl tracking-tight">
                    <span className="tabular-nums text-xs align-top mr-3 text-ink/40">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {s.group}
                  </span>
                  <span
                    className={`h-px w-12 transition-all duration-500 ${
                      i === active ? 'bg-mint-500 w-20' : 'bg-ink/15'
                    }`}
                  />
                </button>
              </li>
            ))}
          </ul>

          <div className="md:col-span-7 md:pl-10 md:border-l border-ink/10">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.group}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="sticky top-32"
              >
                <p className="text-xs uppercase tracking-[0.2em] text-mint-600">
                  {current.group}
                </p>
                <p className="mt-4 font-display text-2xl md:text-3xl leading-snug text-balance">
                  {current.blurb}
                </p>
                <ul className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3">
                  {current.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-ink/80 border-t border-ink/5 pt-3"
                    >
                      <span className="mt-2 h-1 w-1 rounded-full bg-mint-500 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
