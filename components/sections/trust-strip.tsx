import { Marquee } from '@/components/primitives/marquee';

const items = [
  '50+ years independently owned',
  'Most dental insurances accepted',
  'New patients welcome',
  'Same-day emergency care',
  'Dr. Sunny Patel · DDS',
  'Members ADA · ODA · Stark County Dental Society',
  'Modern equipment · gentle hands',
  'Cleveland Clinic Mercy residency-trained',
];

export function TrustStrip() {
  return (
    <section className="border-y border-ink/10 bg-ivory-200/60 py-5">
      <Marquee>
        {items.map((t, i) => (
          <span key={i} className="flex items-center gap-16 text-2xs uppercase tracking-[0.22em] text-ink/70">
            <span>{t}</span>
            <span aria-hidden className="text-mint-500">●</span>
          </span>
        ))}
      </Marquee>
    </section>
  );
}
