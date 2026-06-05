import type { Metadata } from 'next';
import { ContactHero } from '@/components/sections/contact-hero';
import { EmergencyBand } from '@/components/sections/emergency-band';
import { ContactForm } from '@/components/sections/contact-form';
import { Visit } from '@/components/sections/visit';
import { InsuranceStrip } from '@/components/sections/insurance-strip';
import { FAQ } from '@/components/sections/faq';
import { CTABand } from '@/components/sections/cta-band';

export const metadata: Metadata = {
  title: 'Contact — Canton Family Dentistry',
  description:
    'Call (330) 453-8787 or send a message. Canton Family Dentistry is at 603 13th Street NW, Canton, Ohio. Mon–Thu, 9 AM – 5 PM. Same-day emergency slots available.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <EmergencyBand />
      <ContactForm />
      <Visit />
      <InsuranceStrip />
      <FAQ />
      <CTABand />
    </>
  );
}
