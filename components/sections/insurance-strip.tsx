import { Reveal } from '@/components/primitives/reveal';

const carriers = [
  'Delta Dental',
  'MetLife',
  'Aetna',
  'Cigna',
  'United Healthcare',
  'Guardian',
  'BCBS',
  'Humana',
  'Anthem',
];

export function InsuranceStrip() {
  return (
    <section className="py-20 md:py-28">
      <div className="container-edge">
        <Reveal>
          <p className="eyebrow">Insurance & payment</p>
        </Reveal>
        <div className="mt-6 grid gap-10 md:grid-cols-12 items-end">
          <Reveal delay={0.05} className="md:col-span-7">
            <h2 className="display-3 text-balance">
              Most major insurances accepted.<br />
              <span className="italic font-light text-mint-600">Verified in minutes.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="md:col-span-5">
            <p className="text-ink/70 leading-relaxed">
              Call ahead and Liz will check your benefits before you arrive — so the financial part
              of your visit isn't a surprise. We also offer in-house payment plans for larger work.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <ul className="mt-12 flex flex-wrap gap-3">
            {carriers.map((c) => (
              <li
                key={c}
                className="text-xs uppercase tracking-[0.18em] text-ink/70 rounded-full border border-ink/15 px-4 py-2"
              >
                {c}
              </li>
            ))}
            <li className="text-xs uppercase tracking-[0.18em] text-ink/40 rounded-full border border-dashed border-ink/15 px-4 py-2">
              + many more
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
