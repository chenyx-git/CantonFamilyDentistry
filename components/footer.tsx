import Link from 'next/link';
import { site } from '@/lib/site';

export function Footer() {
  return (
    <footer className="relative bg-ink text-ivory overflow-hidden">
      <div className="container-edge pt-24 pb-10">
        <div className="grid gap-14 md:gap-20 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="eyebrow !text-ivory/50 before:!bg-ivory/30">Canton Family Dentistry</p>
            <h2 className="mt-6 font-display text-4xl md:text-5xl lg:text-6xl tracking-tightest leading-[1.02]">
              Care that's been here<br />
              <span className="italic font-light">for half a century.</span>
            </h2>
            <p className="mt-8 max-w-md text-ivory/65 leading-relaxed">
              {site.promise}
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href={site.phoneHref} className="inline-flex items-center gap-2 rounded-full bg-ivory text-ink px-6 py-3 text-sm font-medium hover:bg-mint transition-colors">
                Call {site.phone}
              </a>
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-full border border-ivory/20 px-6 py-3 text-sm font-medium hover:border-ivory transition-colors">
                Book a visit
              </Link>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="text-2xs uppercase tracking-[0.22em] text-ivory/45">Visit</p>
            <address className="not-italic mt-5 leading-relaxed text-ivory/80">
              {site.address.line1}<br />
              {site.address.city}, {site.address.state} {site.address.zip}
            </address>
            <p className="mt-3 text-sm text-ivory/55">{site.address.note}</p>
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(
                `${site.address.line1}, ${site.address.city}, ${site.address.state} ${site.address.zip}`
              )}`}
              target="_blank"
              rel="noopener"
              className="mt-5 inline-flex link-underline text-sm text-mint"
            >
              Get directions →
            </a>
          </div>

          <div className="md:col-span-2">
            <p className="text-2xs uppercase tracking-[0.22em] text-ivory/45">Hours</p>
            <ul className="mt-5 space-y-1.5 text-sm">
              {site.hours.map((h) => (
                <li key={h.day} className="flex justify-between gap-4">
                  <span className="text-ivory/55">{h.day}</span>
                  <span className="tabular-nums">{h.range}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="text-2xs uppercase tracking-[0.22em] text-ivory/45">Explore</p>
            <ul className="mt-5 space-y-2 text-sm">
              {site.nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="link-underline text-ivory/80 hover:text-ivory">
                    {n.label}
                  </Link>
                </li>
              ))}
              <li>
                <a href={site.social.facebook} target="_blank" rel="noopener" className="link-underline text-ivory/80">
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-ivory/10 flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-6">
          <p className="text-xs text-ivory/50">
            © {new Date().getFullYear()} {site.name}. All rights reserved. Independently owned & operated.
          </p>
          <p className="text-xs text-ivory/50">
            Designed in Canton. Built to last. <span className="text-mint">●</span> 50+ years of trust.
          </p>
        </div>
      </div>

      <div aria-hidden className="pointer-events-none select-none absolute -bottom-24 inset-x-0 text-center">
        <span className="font-display italic text-[14vw] leading-none tracking-tightest text-ivory/[0.04]">
          Canton, Ohio
        </span>
      </div>
    </footer>
  );
}
