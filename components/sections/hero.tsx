'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { site } from '@/lib/site';
import { heroImage } from '@/lib/content';
import { WordReveal, Reveal } from '@/components/primitives/reveal';
import { Magnetic } from '@/components/primitives/magnetic';

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '24%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.4]);

  return (
    <section ref={ref} className="relative pt-32 md:pt-40 pb-12 overflow-hidden">
      <div className="container-edge relative">
        <motion.div style={{ opacity }} className="relative z-10">
          <Reveal>
            <p className="eyebrow">Canton, Ohio · Established 1974</p>
          </Reveal>

          <h1 className="display-1 mt-8 text-balance">
            <WordReveal text="Dental care" />{' '}
            <span className="italic font-light text-mint-600">
              <WordReveal text="that's been" delay={0.2} />
            </span>{' '}
            <WordReveal text="here for half a century." delay={0.35} />
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 grid gap-10 md:grid-cols-12 items-end"
          >
            <p className="md:col-span-5 max-w-md text-lg leading-relaxed text-ink/70">
              Independently owned, family-led, and quietly modern. Led by Dr. Sunny Patel — a Canton
              native who took the keys in 2024 — we take care of the everyday and the unexpected.
            </p>

            <div className="md:col-span-7 flex flex-wrap gap-3 md:justify-end">
              <Magnetic strength={0.2}>
                <Link href="/contact" className="button-primary">
                  Book a visit
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </Magnetic>
              <a href={site.phoneHref} className="button-ghost">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6A19.79 19.79 0 012.12 4.18 2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.36 1.9.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0122 16.92z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                </svg>
                {site.phone}
              </a>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative mt-16 md:mt-24"
        >
          <div className="relative aspect-[16/9] md:aspect-[21/9] overflow-hidden rounded-3xl bg-ink/5">
            <motion.div style={{ y, scale }} className="absolute inset-0">
              <Image
                src={heroImage.src}
                alt={heroImage.alt}
                fill
                priority
                sizes="(min-width: 1024px) 1280px, 100vw"
                className="object-cover"
              />
            </motion.div>

            <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />

            <div className="absolute bottom-6 left-6 right-6 md:bottom-10 md:left-10 md:right-10 flex flex-wrap items-end justify-between gap-6 text-ivory">
              <div>
                <p className="text-2xs uppercase tracking-[0.22em] text-ivory/70">In the chair today</p>
                <p className="mt-2 font-display text-2xl md:text-3xl tracking-tight">
                  Same-day emergency slots
                </p>
              </div>
              <div className="flex gap-8 text-sm">
                <div>
                  <div className="text-3xl md:text-4xl font-display tabular-nums">{site.yearsServing}+</div>
                  <div className="text-ivory/70 text-xs uppercase tracking-widest mt-1">Years serving Canton</div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-display tabular-nums">6</div>
                  <div className="text-ivory/70 text-xs uppercase tracking-widest mt-1">On-staff care team</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <div aria-hidden className="pointer-events-none absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full bg-mint/20 blur-3xl" />
    </section>
  );
}
