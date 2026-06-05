'use client';

import { motion } from 'framer-motion';
import { team } from '@/lib/content';
import { Reveal } from '@/components/primitives/reveal';

export function Team() {
  return (
    <section id="team" className="relative py-28 md:py-40">
      <div className="container-edge">
        <div className="grid gap-10 md:grid-cols-12 items-end">
          <div className="md:col-span-7">
            <Reveal><p className="eyebrow">The people</p></Reveal>
            <Reveal delay={0.05}>
              <h2 className="display-2 mt-6 text-balance">
                Six people, one chair, <br />
                <span className="italic font-light text-mint-600">200+ years between them.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="md:col-span-5">
            <p className="text-ink/70 leading-relaxed">
              You'll see the same names, the same faces, year after year. That continuity is the
              quiet difference between a practice and a transaction.
            </p>
          </Reveal>
        </div>

        <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((m, i) => (
            <motion.li
              key={m.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="group relative rounded-3xl bg-ivory-200/50 hover:bg-ink hover:text-ivory transition-colors duration-500 p-7 overflow-hidden"
            >
              <div className="flex items-center gap-4">
                <div className="grid place-items-center h-14 w-14 rounded-full bg-mint-100 group-hover:bg-mint-400 transition-colors text-ink font-display text-lg">
                  {m.initials}
                </div>
                <div>
                  <p className="font-display text-xl tracking-tight">{m.name}</p>
                  <p className="text-xs text-current/60 mt-0.5">{m.role}</p>
                </div>
              </div>
              <p className="mt-6 text-sm text-current/75 leading-relaxed">{m.bio}</p>
              <p className="mt-5 pt-5 border-t border-current/10 text-2xs uppercase tracking-[0.18em] text-current/55">
                {m.credentials}
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
