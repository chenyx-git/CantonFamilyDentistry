import Link from 'next/link';
import { Reveal, WordReveal } from '@/components/primitives/reveal';
import { site } from '@/lib/site';

export function EmergencyBand() {
  return (
    <section className="relative py-20 md:py-24">
      <div className="container-edge">
        <div className="relative rounded-3xl border border-ink/10 bg-ivory p-8 md:p-12 overflow-hidden grid md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-8">
            <Reveal>
              <p className="eyebrow text-mint-600 before:!bg-mint-400">Dental emergency</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="display-3 mt-6 text-balance">
                <WordReveal text="Pain today?" />{' '}
                <span className="italic font-light text-mint-600">
                  <WordReveal text="Call now — we hold same-day slots." delay={0.15} />
                </span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="md:col-span-4 flex md:justify-end">
            <a href={site.phoneHref} className="button-primary text-base">
              Call {site.phone}
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
