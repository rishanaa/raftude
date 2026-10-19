import type { Metadata } from 'next';

export const siteUrl = 'https://raftude.vercel.app';
export const siteName = 'Raftude Bags';
export const defaultDescription = 'Raftude Bags manufactures wholesale and custom branded bags in Manjeri, Kerala, India. Explore corporate bags, backpacks, private label and bulk orders.';
export const mapsUrl = 'https://www.google.com/maps/place/Raftude+bag+manufacturing+wholesale/@11.105229,76.108768,17z/data=!4m8!3m7!1s0x3ba6353191d2392f:0xbbd2a7f057565bf0!8m2!3d11.1052237!4d76.1113429!9m1!1b1!16s%2Fg%2F11spp4v6xs';

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const fullTitle = `${title} | ${siteName}`;
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: `${siteUrl}${path}` },
    openGraph: {
      type: 'website', locale: 'en_IN', siteName,
      title: fullTitle, description, url: `${siteUrl}${path}`,
      images: [{ url: `${siteUrl}/images/brand/raftude-logo.png`, width: 512, height: 512, alt: 'Raftude Global Leather logo' }],
    },
    twitter: { card: 'summary', title: fullTitle, description, images: [`${siteUrl}/images/brand/raftude-logo.png`] },
  };
}

export const businessSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite', '@id': `${siteUrl}/#website`, url: `${siteUrl}/`,
      name: siteName, alternateName: 'Raftude', inLanguage: 'en-IN',
      publisher: { '@id': `${siteUrl}/#business` },
    },
    {
      '@type': 'LocalBusiness', '@id': `${siteUrl}/#business`,
      name: siteName, alternateName: 'RaftuDe Global Leather',
      url: `${siteUrl}/`, description: defaultDescription,
      logo: `${siteUrl}/images/brand/raftude-logo.png`,
      image: `${siteUrl}/images/brand/raftude-logo.png`,
      telephone: '+918848645002', email: 'raftudemji@gmail.com',
      foundingDate: '2015',
      address: {
        '@type': 'PostalAddress', streetAddress: 'Mullampara Town',
        addressLocality: 'Manjeri', addressRegion: 'Kerala',
        postalCode: '676121', addressCountry: 'IN',
      },
      geo: { '@type': 'GeoCoordinates', latitude: 11.1052237, longitude: 76.1113429 },
      hasMap: mapsUrl, sameAs: [mapsUrl],
      areaServed: { '@type': 'Country', name: 'India' },
    },
  ],
};
