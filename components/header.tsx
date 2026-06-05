'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { site } from '@/lib/site';
import { clsx } from 'clsx';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  return (
    <>
      <header
        className={clsx(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-out-expo',
          scrolled ? 'py-3' : 'py-5'
        )}
      >
        <div
          className={clsx(
            'container-edge flex items-center justify-between rounded-full transition-all duration-500',
            scrolled
              ? 'bg-ivory/85 backdrop-blur-md ring-1 ring-ink/5 shadow-[0_8px_30px_-12px_rgba(14,27,31,0.15)] px-4 md:px-6 py-2'
              : 'bg-transparent px-0 py-0'
          )}
        >
          <Link
            href="/"
            className="group flex items-center gap-2 text-ink"
            aria-label="Canton Family Dentistry — Home"
          >
            <Logo />
            <span className="hidden sm:flex flex-col leading-none">
              <span className="font-display text-[1.05rem] tracking-tight">Canton Family</span>
              <span className="text-[0.65rem] uppercase tracking-[0.22em] text-ink/55">
                Dentistry · est. 1974
              </span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-9">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="link-underline text-sm text-ink/80 hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <a
              href={site.phoneHref}
              className="text-sm font-medium text-ink/80 hover:text-ink transition-colors"
            >
              {site.phone}
            </a>
            <Link href="/contact" className="button-primary !py-2.5 !px-5 text-sm">
              Book a visit
              <Arrow />
            </Link>
          </div>

          <button
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="lg:hidden rounded-full p-2 hover:bg-ink/5 transition-colors"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M3 7h18M3 17h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-ink text-ivory"
          >
            <div className="container-edge flex items-center justify-between py-5">
              <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-2">
                <Logo color="#F7F5F1" />
                <span className="font-display tracking-tight">Canton Family</span>
              </Link>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="rounded-full p-2 hover:bg-white/10"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <nav className="container-edge mt-16 flex flex-col gap-6">
              {site.nav.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.06, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    onClick={() => setOpen(false)}
                    href={item.href}
                    className="font-display text-5xl tracking-tightest"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="container-edge absolute bottom-10 inset-x-0 flex flex-col gap-3">
              <a href={site.phoneHref} className="text-2xl font-display tracking-tight">
                {site.phone}
              </a>
              <a href={site.emailHref} className="text-sm text-ivory/70">
                {site.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Logo({ color = '#0E1B1F' }: { color?: string }) {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden>
      <path
        d="M16 4c-3 0-5 1.4-6.5 1.4S6 4 4 4.5C2 5 1 7 1.5 10.5c.4 2.8 2 6 3.2 9 1 2.6 2.6 8 4.5 8 1.6 0 1.7-3.6 3.3-3.6 1.6 0 1.6 3.6 3.3 3.6h.4c1.7 0 1.7-3.6 3.3-3.6 1.6 0 1.7 3.6 3.3 3.6 1.9 0 3.5-5.4 4.5-8 1.2-3 2.8-6.2 3.2-9C30.9 7 30 5 28 4.5 26 4 24 5.4 22.5 5.4 21 5.4 19 4 16 4z"
        stroke={color}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="13" r="1.4" fill={color} />
    </svg>
  );
}

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
