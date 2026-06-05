import { Hero } from '@/components/sections/hero';
import { TrustStrip } from '@/components/sections/trust-strip';
import { Care } from '@/components/sections/care';
import { Story } from '@/components/sections/story';
import { Team } from '@/components/sections/team';
import { Stories } from '@/components/sections/stories';
import { NewPatients } from '@/components/sections/new-patients';
import { FAQ } from '@/components/sections/faq';
import { CTABand } from '@/components/sections/cta-band';

export default function Page() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <Care />
      <Story />
      <Team />
      <Stories />
      <NewPatients />
      <FAQ />
      <CTABand />
    </>
  );
}
