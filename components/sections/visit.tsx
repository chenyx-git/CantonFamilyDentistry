'use client';

import { useState } from 'react';
import { site } from '@/lib/site';
import { Reveal } from '@/components/primitives/reveal';

const mapQuery = encodeURIComponent(
  `${site.address.line1}, ${site.address.city}, ${site.address.state} ${site.address.zip}`
);

export function Visit() {
  const [mapLoaded, setMapLoaded] = useState(false);
  return (
    <section className="relative py-20 md:py-28 bg-ivory-200/60">
      <div className="container-edge grid gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <Reveal><p className="eyebrow">Visit us</p></Reveal>
          <Reveal delay={0.05}>
            <h2 className="display-3 mt-6 text-balance">
              603 13th Street NW.<br />
              <span className="italic font-light text-mint-600">Just off Cleveland Avenue.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <ul className="mt-10 space-y-6">
              <Card title="Address">
                <p>{site.address.line1}</p>
                <p className="text-ink/70">
                  {site.address.city}, {site.address.state} {site.address.zip}
                </p>
                <a
                  href={`https://maps.google.com/?q=${mapQuery}`}
                  target="_blank"
                  rel="noopener"
                  className="mt-3 inline-flex link-underline text-mint-600 text-sm"
                >
                  Open in Google Maps →
                </a>
              </Card>
              <Card title="Parking">
                <p>Free patient parking on-site.</p>
                <p className="text-ink/70">Ground-level entrance, ADA accessible.</p>
              </Card>
              <Card title="Hours">
                <ul className="grid grid-cols-2 gap-x-6 gap-y-1.5">
                  {site.hours.map((h) => (
                    <li key={h.day} className="flex justify-between">
                      <span className="text-ink/55 w-12">{h.day}</span>
                      <span className="tabular-nums">{h.range}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="md:col-span-7">
          <div className="relative aspect-square md:aspect-[4/5] rounded-3xl overflow-hidden border border-ink/10 bg-ivory-200">
            {mapLoaded ? (
              <iframe
                title="Map to Canton Family Dentistry"
                src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
                className="absolute inset-0 h-full w-full grayscale-[0.4] contrast-[0.95]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <button
                type="button"
                onClick={() => setMapLoaded(true)}
                className="absolute inset-0 grid place-items-center bg-gradient-to-br from-mint-100 to-ivory-200 group"
                aria-label="Load interactive map"
              >
                <div className="relative">
                  <svg width="64" height="64" viewBox="0 0 64 64" fill="none" className="text-mint-600 group-hover:scale-110 transition-transform duration-500">
                    <path d="M32 8C22 8 14 16 14 26c0 12 18 30 18 30s18-18 18-30c0-10-8-18-18-18z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
                    <circle cx="32" cy="26" r="6" stroke="currentColor" strokeWidth="2" />
                  </svg>
                </div>
                <span className="absolute bottom-24 text-2xs uppercase tracking-[0.22em] text-ink/55">
                  Tap to load map
                </span>
              </button>
            )}
            <div className="pointer-events-none absolute inset-x-6 bottom-6">
              <div className="rounded-2xl bg-ivory shadow-xl p-5 flex items-center justify-between gap-4">
                <div>
                  <p className="text-2xs uppercase tracking-[0.22em] text-ink/55">Canton Family Dentistry</p>
                  <p className="font-display text-lg tracking-tight mt-1">{site.address.line1}</p>
                </div>
                <a
                  href={`https://maps.google.com/?q=${mapQuery}`}
                  target="_blank"
                  rel="noopener"
                  className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-ink text-ivory px-4 py-2 text-xs font-medium"
                >
                  Directions →
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <li className="rounded-2xl bg-ivory border border-ink/10 p-6">
      <p className="text-2xs uppercase tracking-[0.22em] text-ink/55">{title}</p>
      <div className="mt-3 text-base leading-relaxed">{children}</div>
    </li>
  );
}
