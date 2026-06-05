import type { Metadata } from 'next';
import { Inter, Fraunces } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import { SmoothScroll } from '@/components/smooth-scroll';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { StickyMobileCTA } from '@/components/sticky-mobile-cta';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  axes: ['opsz', 'SOFT'],
  display: 'swap',
});

const siteUrl = 'https://www.cantonfamilydentistryinc.com';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Canton Family Dentistry — Trusted dental care in Canton, OH since 1974',
    template: '%s — Canton Family Dentistry',
  },
  description:
    'Independently owned dental practice serving Canton, Ohio for over 50 years. Preventative, restorative, cosmetic and emergency dentistry led by Dr. Sunny Patel, DDS.',
  keywords: [
    'dentist Canton Ohio',
    'family dentistry Canton OH',
    'emergency dentist Canton',
    'root canal Canton Ohio',
    'tooth extraction Canton',
    'Dr. Sunny Patel dentist',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    title: 'Canton Family Dentistry — 50+ years of trusted dental care',
    description:
      'Independently owned dental practice in Canton, OH. Preventative, restorative, cosmetic and emergency dentistry.',
    url: siteUrl,
    siteName: 'Canton Family Dentistry',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Canton Family Dentistry',
    description: 'Trusted, independently-owned dental care in Canton, OH since 1974.',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-ivory"
        >
          Skip to content
        </a>
        <SmoothScroll>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </SmoothScroll>
        <StickyMobileCTA />
        <Script
          id="ld-dentist"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Dentist',
              name: 'Canton Family Dentistry',
              image: `${siteUrl}/og.jpg`,
              telephone: '+1-330-453-8787',
              email: 'Info@cantonfamilydentistryinc.com',
              priceRange: '$$',
              address: {
                '@type': 'PostalAddress',
                streetAddress: '603 13th Street NW',
                addressLocality: 'Canton',
                addressRegion: 'OH',
                postalCode: '44703',
                addressCountry: 'US',
              },
              geo: { '@type': 'GeoCoordinates', latitude: 40.8264, longitude: -81.3784 },
              url: siteUrl,
              openingHoursSpecification: [
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'],
                  opens: '09:00',
                  closes: '17:00',
                },
              ],
              founder: { '@type': 'Person', name: 'Dr. Sunny Patel, DDS' },
              foundingDate: '1974',
            }),
          }}
        />
      </body>
    </html>
  );
}
