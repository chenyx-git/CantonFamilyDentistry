'use client';

import Link from 'next/link';
import { Reveal, WordReveal } from '@/components/primitives/reveal';
import { Magnetic } from '@/components/primitives/magnetic';
import { site } from '@/lib/site';

export function CTABand() {
  return (
    <section className="relative py-28 md:py-40">
      <div className="container-edge">
        <div className="relative rounded-[2.5rem] bg-ink text-ivory p-10 md:p-20 overflow-hidden">
          <Reveal>
            <p className="eyebrow !text-ivory/55 before:!bg-ivory/30">Make an appointment</p>
          </Reveal>
          <h2 className="display-1 mt-8 text-balance max-w-4xl">
            <WordReveal text="A brighter smile" />{' '}
            <span className="italic font-light text-mint">
              <WordReveal text="starts with a call." delay={0.15} />
            </span>
          </h2>
          <div className="mt-12 flex flex-wrap gap-4">
            <Magnetic>
              <a
                href={site.phoneHref}
                className="inline-flex items-center gap-3 rounded-full bg-ivory text-ink px-8 py-5 text-base font-medium hover:bg-mint transition-colors"
              >
                Call {site.phone}
              </a>
            </Magnetic>
            <Magnetic>
              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full border border-ivory/25 px-8 py-5 text-base font-medium hover:bg-ivory/5 transition-colors"
              >
                Book online
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </Magnetic>
          </div>

          <div className="mt-16 pt-10 border-t border-ivory/10 grid sm:grid-cols-3 gap-6 text-sm">
            <div>
              <p className="text-2xs uppercase tracking-[0.22em] text-ivory/45">Office</p>
              <p className="mt-2">{site.address.line1}</p>
              <p className="text-ivory/70">{site.address.city}, {site.address.state} {site.address.zip}</p>
            </div>
            <div>
              <p className="text-2xs uppercase tracking-[0.22em] text-ivory/45">Hours</p>
              <p className="mt-2">Mon – Thu</p>
              <p className="text-ivory/70">9:00 AM – 5:00 PM</p>
            </div>
            <div>
              <p className="text-2xs uppercase tracking-[0.22em] text-ivory/45">Emergencies</p>
              <p className="mt-2">Same-day slots held</p>
              <p className="text-ivory/70">Active & new patients</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
