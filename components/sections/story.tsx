'use client';

import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { storyImage } from '@/lib/content';
import { Reveal } from '@/components/primitives/reveal';

export function Story() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  return (
    <section className="relative bg-ivory-200/60 py-28 md:py-40">
      <div className="container-edge">
        <div className="grid gap-12 md:gap-20 md:grid-cols-12 items-start">
          <div ref={ref} className="md:col-span-6 lg:col-span-5 relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-ink/5">
              <motion.div style={{ y }} className="absolute -inset-y-10">
                <Image
                  src={storyImage.src}
                  alt={storyImage.alt}
                  fill
                  sizes="(min-width: 768px) 40vw, 100vw"
                  className="object-cover"
                />
              </motion.div>
            </div>
            <div className="absolute -bottom-6 -right-6 bg-ivory rounded-2xl shadow-xl p-6 max-w-[14rem] hidden md:block">
              <p className="text-2xs uppercase tracking-[0.22em] text-ink/55">Owner since 2024</p>
              <p className="mt-2 font-display text-xl tracking-tight">Dr. Sunny Patel</p>
              <p className="mt-1 text-xs text-ink/55">DDS · Canton native</p>
            </div>
          </div>

          <div className="md:col-span-6 lg:col-span-7 md:pl-6">
            <Reveal>
              <p className="eyebrow">Our story</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="display-2 mt-6 text-balance">
                A practice old enough to be trusted,<br />
                <span className="italic font-light text-mint-600">new enough to surprise you.</span>
              </h2>
            </Reveal>

            <div className="mt-10 space-y-6 text-ink/75 leading-relaxed max-w-xl">
              <Reveal delay={0.1} as="p">
                Canton Family Dentistry has been part of this community for over fifty years —
                long enough that we're cleaning the teeth of patients whose grandparents we treated.
              </Reveal>
              <Reveal delay={0.15} as="p">
                In 2024, Dr. Sunny Patel — a Canton native, Ohio State-trained, and Cleveland Clinic
                Mercy residency-finished — took over ownership. The pace is steady. The same hygienists
                are still here. The technology behind them is brand new.
              </Reveal>
              <Reveal delay={0.2} as="p">
                We're independently owned, never part of a chain. That means we answer to you —
                not a private-equity inbox — when we recommend treatment.
              </Reveal>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-6 md:gap-10 border-t border-ink/10 pt-10 max-w-xl">
              <Stat n="50+" label="Years serving Canton" />
              <Stat n="6" label="Care professionals" />
              <Stat n="100%" label="Independently owned" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div>
      <div className="font-display text-3xl md:text-4xl tracking-tightest tabular-nums">{n}</div>
      <div className="text-2xs uppercase tracking-[0.22em] text-ink/55 mt-2">{label}</div>
    </div>
  );
}
