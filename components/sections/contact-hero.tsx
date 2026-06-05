'use client';

import { motion } from 'framer-motion';
import { site } from '@/lib/site';
import { Reveal, WordReveal } from '@/components/primitives/reveal';

export function ContactHero() {
  return (
    <section className="relative pt-32 md:pt-40 pb-12 overflow-hidden">
      <div className="container-edge relative">
        <Reveal>
          <p className="eyebrow">Contact</p>
        </Reveal>

        <h1 className="display-1 mt-8 text-balance max-w-5xl">
          <WordReveal text="Let's get you" />{' '}
          <span className="italic font-light text-mint-600">
            <WordReveal text="in the chair." delay={0.2} />
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 max-w-xl text-lg leading-relaxed text-ink/70"
        >
          Calling is fastest — Liz answers in person during office hours. Or send the form below
          and we'll respond the next business morning.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap gap-3"
        >
          <a href={site.phoneHref} className="button-primary">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.36 1.9.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0122 16.92z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
            </svg>
            {site.phone}
          </a>
          <a href={site.emailHref} className="button-ghost">
            {site.email}
          </a>
        </motion.div>
      </div>

      <div aria-hidden className="pointer-events-none absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-mint/20 blur-3xl" />
    </section>
  );
}
