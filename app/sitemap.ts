import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://www.cantonfamilydentistryinc.com';
  return [
    { url: `${base}/`, lastModified: new Date(), priority: 1, changeFrequency: 'monthly' },
    { url: `${base}/contact`, lastModified: new Date(), priority: 0.9, changeFrequency: 'monthly' },
  ];
}
