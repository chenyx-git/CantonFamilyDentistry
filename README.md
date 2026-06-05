# Canton Family Dentistry — Premium Redesign

An Awwwards-grade rebuild of [cantonfamilydentistryinc.com](https://www.cantonfamilydentistryinc.com/contact) for a 50-year-old, independently-owned dental practice in Canton, Ohio.

Stack: **Next.js 14 · React 18 · TypeScript · Tailwind CSS · Framer Motion · GSAP · Lenis**.

---

## Install & run

```bash
cd canton-dentistry-redesign
npm install
npm run dev          # http://localhost:3000
npm run build && npm start
```

## Deploy

The simplest path is **Vercel**:

```bash
npx vercel
```

Or any host that runs Node 18+. For static export of the marketing pages, add `output: 'export'` in `next.config.mjs` and `npm run build`.

---

## Project structure

```
app/
  layout.tsx           Root layout · fonts · JSON-LD schema · header/footer
  page.tsx             Home (Hero → Care → Story → Team → Stories → New Patients → FAQ → CTA)
  contact/page.tsx     /contact (Hero → Emergency → Form → Visit → Insurance → FAQ → CTA)
  sitemap.ts · robots.ts
  globals.css          Tailwind layers · typography · grain · reveal masks
components/
  header.tsx           Sticky pill nav · mobile sheet menu
  footer.tsx           4-column · oversized wordmark
  sticky-mobile-cta.tsx
  smooth-scroll.tsx    Lenis with reduced-motion fallback
  primitives/          Reveal · WordReveal · Magnetic · Marquee
  sections/            Each marketing section is one file
lib/
  site.ts              Single source of truth: hours, contact, nav
  content.ts           Services · team · testimonials · FAQs · image URLs
```

---

## Design system

| Token | Value | Use |
| --- | --- | --- |
| `ivory` | `#F7F5F1` | Page background |
| `ink` | `#0E1B1F` | Body text, dark surfaces, primary button |
| `mint` | `#7FB8A3` | Brand accent, italic highlights, success |
| `gold` | `#C9A961` | Heritage moments, star ratings |

- **Display:** Fraunces (variable, optical sizing + soft axis). Italic for emphasis throughout.
- **Body / UI:** Inter (variable, tabular figures for numerics).
- **Type system:** `.display-1` / `.display-2` / `.display-3` use `clamp()` for fluid scale.
- **Motion:** Lenis smooth scroll · Framer Motion variants · text-mask `WordReveal` · magnetic buttons. Honours `prefers-reduced-motion`.

---

## Sitemap

```
/                       Home
/contact                Contact (target page)
/sitemap.xml            Auto-generated
/robots.txt             Auto-generated
```

Future scaffold-ready: `/services/[slug]`, `/team/[name]`, `/insurance`, `/emergency-dental-canton-oh`.

---

## Animation breakdown

| Where | What | Library |
| --- | --- | --- |
| Page chrome | Lenis smooth scroll, momentum easing | Lenis |
| All headlines | Word-by-word mask reveal | Framer Motion |
| Hero image | Parallax `y` + slow scale + opacity fade | Framer Motion `useScroll` |
| Trust strip | Continuous marquee | CSS animation |
| Care section | Animated index list, sticky pane swap | Framer Motion `AnimatePresence` |
| Story | Parallax portrait, floating badge | Framer Motion |
| Team | Staggered card reveal, hover-invert | Framer Motion |
| Stories | Slide-by-slide quote reveal | Framer Motion |
| FAQ | Accordion height/opacity animation | Framer Motion |
| Buttons | Magnetic effect + arrow gap shift | Framer Motion |
| Mobile menu | Full-screen overlay, staggered link reveals | Framer Motion |
| Sticky CTA | Scroll-triggered slide-up | CSS + state |
| Page sections | Intersection-observed fade-up via `<Reveal />` | Framer Motion |

GSAP is wired in `package.json` and ready to use for ScrollTrigger pinning when adding more advanced sections (e.g., a pinned timeline of the 50-year story).

---

## SEO & accessibility

- Full `<title>` template + `OpenGraph` + Twitter card metadata.
- JSON-LD `Dentist` schema in `app/layout.tsx` with address, phone, hours, founder, founding date.
- Auto-generated `sitemap.xml` and `robots.txt`.
- Skip-to-content link, semantic landmarks, labelled form fields, `aria-expanded` on the FAQ.
- Color contrast meets WCAG AA at minimum (ink/ivory ≥ 14:1, ink on mint button ≥ 4.6:1).
- `prefers-reduced-motion` disables Lenis, mask reveals, and magnetic transforms.
- `tel:` and `mailto:` links throughout; mobile keyboards hinted via `inputmode`.

---

## Conversion improvements vs. the original

1. **Header CTA + tap-to-call** in every viewport — the original buries the phone in the footer.
2. **Sticky mobile call/book bar** appears after the first scroll.
3. **Emergency band** on `/contact` — a high-intent path the original lacks entirely.
4. **Inline insurance verification copy + carrier chips** — eliminates the #1 friction point.
5. **Reason-for-visit chip selector** in the contact form — qualifies leads automatically.
6. **Step-by-step "What your first visit looks like"** — removes uncertainty for new patients.
7. **Real testimonials with star rating + Google attribution** — social proof above the fold of the testimonial section.
8. **Hours displayed as a clean table** instead of a comma sentence — scannable in <1s.
9. **Same-day emergency slot promise** repeated in hero, emergency band, and CTA — captures urgent searches.
10. **Map embed with directions button overlay** — fewer steps from intent to driving.

---

## Image sources

All hero, story, and supporting imagery is licensed from Unsplash (royalty-free, commercial use permitted).

| File | Source | Photographer credit |
| --- | --- | --- |
| Hero — bright dental interior | unsplash.com `photo-1606811971618` | Caroline LM |
| Story — warm treatment room | unsplash.com `photo-1588776814546` | Quang Tri Nguyen |
| Team — clinician portrait | unsplash.com `photo-1629909613654` | Tima Miroshnichenko (Pexels mirror) |

For production, replace with on-brand photography of the actual practice, team, and Dr. Patel.

---

## Asset list

- `public/og.jpg` — 1200×630 OpenGraph image (add when shipping).
- `public/favicon.ico`, `public/apple-touch-icon.png` — add when shipping.
- Fonts are streamed via `next/font/google` — no manual asset hosting required.

---

## Where to go next

- Wire `components/sections/contact-form.tsx` to a transactional email service (Resend, Postmark, SendGrid).
- Add `/services/[slug]` MDX pages for SEO landing pages: "Root Canal Canton OH", "Emergency Dentist Canton OH", etc.
- Plug Google Reviews API into `<Stories />` for live testimonials.
- Add a Calendly or Zocdoc booking embed behind the "Book a visit" CTA.
