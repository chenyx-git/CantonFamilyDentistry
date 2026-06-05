'use client';

import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Reveal } from '@/components/primitives/reveal';
import { site } from '@/lib/site';

type Status = 'idle' | 'submitting' | 'success' | 'error';

const reasons = [
  'New patient — first visit',
  'Existing patient — routine',
  'Emergency / pain',
  'Insurance question',
  'Cosmetic consultation',
  'Other',
] as const;

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [reason, setReason] = useState<string>(reasons[0]);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    // Simulate a network request — wire to your API/email service in production.
    await new Promise((r) => setTimeout(r, 1100));
    setStatus('success');
  };

  return (
    <section className="relative py-20 md:py-28">
      <div className="container-edge grid gap-12 md:gap-20 md:grid-cols-12">
        <div className="md:col-span-5">
          <Reveal><p className="eyebrow">Send a message</p></Reveal>
          <Reveal delay={0.05}>
            <h2 className="display-3 mt-6 text-balance">
              Tell us why you're calling.<br />
              <span className="italic font-light text-mint-600">We'll take it from there.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-ink/70 leading-relaxed max-w-md">
              Replies come from a real person at the front desk — usually within one business
              morning. For emergencies during office hours, please call {site.phone}.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <dl className="mt-10 space-y-4 text-sm">
              <Row label="Phone" value={site.phone} href={site.phoneHref} />
              <Row label="Email" value={site.email} href={site.emailHref} />
              <Row label="Fax" value={site.fax} />
            </dl>
          </Reveal>
        </div>

        <div className="md:col-span-7">
          <Reveal>
            <div className="relative rounded-3xl bg-ivory border border-ink/10 p-6 sm:p-10 shadow-[0_30px_80px_-40px_rgba(14,27,31,0.25)]">
              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-center py-10"
                  >
                    <div className="mx-auto h-14 w-14 rounded-full bg-mint-100 grid place-items-center">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M5 12l4 4L19 6" stroke="#5FA088" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <h3 className="font-display text-3xl mt-6 tracking-tight">Thanks — we've got it.</h3>
                    <p className="mt-3 text-ink/70 max-w-md mx-auto">
                      Liz will reach out by the next business morning. For anything urgent today,
                      please call {site.phone}.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={onSubmit}
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="grid gap-5"
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field label="Full name" name="name" required autoComplete="name" />
                      <Field label="Phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required />
                    </div>
                    <Field label="Email" name="email" type="email" inputMode="email" autoComplete="email" required />

                    <div>
                      <label className="text-2xs uppercase tracking-[0.2em] text-ink/55">
                        Reason for visit
                      </label>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {reasons.map((r) => (
                          <button
                            type="button"
                            key={r}
                            onClick={() => setReason(r)}
                            className={`text-xs rounded-full px-4 py-2 border transition-all ${
                              reason === r
                                ? 'bg-ink text-ivory border-ink'
                                : 'border-ink/15 text-ink/70 hover:border-ink/40'
                            }`}
                          >
                            {r}
                          </button>
                        ))}
                      </div>
                      <input type="hidden" name="reason" value={reason} />
                    </div>

                    <Field
                      label="Anything we should know?"
                      name="message"
                      as="textarea"
                      rows={4}
                      placeholder="Pain level, scheduling preferences, insurance carrier…"
                    />

                    <label className="flex items-start gap-3 text-xs text-ink/65 leading-relaxed">
                      <input
                        type="checkbox"
                        required
                        className="mt-1 accent-mint-500"
                      />
                      I understand this form is not for emergencies. By submitting I agree to be
                      contacted by Canton Family Dentistry about my request.
                    </label>

                    <div className="flex items-center justify-between gap-4 pt-2">
                      <p className="text-2xs uppercase tracking-[0.2em] text-ink/45">
                        Usually answered next morning
                      </p>
                      <button
                        type="submit"
                        disabled={status === 'submitting'}
                        className="button-primary disabled:opacity-60"
                      >
                        {status === 'submitting' ? 'Sending…' : 'Send message'}
                        {status !== 'submitting' && (
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                            <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        )}
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Row({ label, value, href }: { label: string; value: string; href?: string }) {
  return (
    <div className="flex items-baseline justify-between border-b border-ink/10 pb-3">
      <dt className="text-2xs uppercase tracking-[0.22em] text-ink/55">{label}</dt>
      <dd className="font-display text-lg tracking-tight">
        {href ? (
          <a href={href} className="link-underline">{value}</a>
        ) : value}
      </dd>
    </div>
  );
}

function Field({
  label,
  name,
  as,
  ...rest
}: {
  label: string;
  name: string;
  as?: 'textarea';
} & React.InputHTMLAttributes<HTMLInputElement> &
  React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const baseClass =
    'mt-2 w-full bg-transparent border-b border-ink/15 focus:border-ink py-3 text-base text-ink placeholder:text-ink/35 outline-none transition-colors';
  return (
    <label className="block">
      <span className="text-2xs uppercase tracking-[0.2em] text-ink/55">{label}</span>
      {as === 'textarea' ? (
        <textarea name={name} className={`${baseClass} resize-none`} {...(rest as any)} />
      ) : (
        <input name={name} className={baseClass} {...(rest as any)} />
      )}
    </label>
  );
}
