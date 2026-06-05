'use client';

import Link from 'next/link';
import { Reveal } from '@/components/primitives/reveal';

const steps = [
  {
    n: '01',
    title: 'Reach out',
    body: 'Call (330) 453-8787 or book online. Liz will verify your insurance while you wait.',
  },
  {
    n: '02',
    title: 'Fill out forms',
    body: 'Complete new-patient paperwork online so your first visit starts in the chair, not at the desk.',
  },
  {
    n: '03',
    title: 'Meet the team',
    body: 'A comprehensive exam, X-rays as needed, a hygienist cleaning, and a real conversation.',
  },
  {
    n: '04',
    title: 'A plan, not a pitch',
    body: 'We only recommend what you actually need. Same answer whether it\'s one filling or none.',
  },
];

export function NewPatients() {
  return (
    <section id="new-patients" className="relative py-28 md:py-40">
      <div className="container-edge">
        <div className="grid gap-10 md:grid-cols-12 items-end">
          <div className="md:col-span-7">
            <Reveal><p className="eyebrow">New patients</p></Reveal>
            <Reveal delay={0.05}>
              <h2 className="display-2 mt-6 text-balance">
                Your first visit,<br />
                <span className="italic font-light text-mint-600">made simple.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="md:col-span-5">
            <p className="text-ink/70 leading-relaxed">
              We accept most major dental insurances and welcome new patients of every age.
              Here's how the first appointment goes.
            </p>
          </Reveal>
        </div>

        <ol className="mt-16 grid gap-px sm:grid-cols-2 lg:grid-cols-4 bg-ink/10 rounded-3xl overflow-hidden">
          {steps.map((s, i) => (
            <Reveal
              key={s.n}
              delay={i * 0.05}
              as="li"
              className="bg-ivory p-8 md:p-10 flex flex-col gap-6"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-display tabular-nums text-mint-500">{s.n}</span>
                <span className="h-px flex-1 ml-4 bg-ink/10" />
              </div>
              <h3 className="font-display text-2xl tracking-tight">{s.title}</h3>
              <p className="text-sm text-ink/70 leading-relaxed">{s.body}</p>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={0.15}>
          <div className="mt-12 flex flex-wrap gap-3">
            <Link href="/contact" className="button-primary">
              Book your first visit
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <a href="tel:+13304538787" className="button-ghost">
              Call (330) 453-8787
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
