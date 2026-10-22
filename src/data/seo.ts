import { siteUrl, siteName, pageTitle, pageDescription } from './site.mjs';
import { instagram, mapUrl } from './roost';

// Special hours use explicit dates because "first Monday" is not a weekly rule.
// A new build refreshes this rolling 36-month calendar in Japan time.
function firstMondayClosures(referenceDate = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Tokyo', year: 'numeric', month: 'numeric' }).formatToParts(referenceDate);
  const year = Number(parts.find(part => part.type === 'year')!.value);
  const month = Number(parts.find(part => part.type === 'month')!.value) - 1;
  return Array.from({ length: 36 }, (_, offset) => {
    const start = new Date(Date.UTC(year, month + offset, 1));
    const firstMonday = 1 + (8 - start.getUTCDay()) % 7;
    const date = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth(), firstMonday)).toISOString().slice(0, 10);
    return {
      '@type': 'OpeningHoursSpecification',
      validFrom: date,
      validThrough: date,
      opens: '00:00',
      closes: '00:00',
    };
  });
}

export function createStructuredData(imageUrls: string[]) {
  const businessId = `${siteUrl}#cafe`;
  const websiteId = `${siteUrl}#website`;
  const pageId = `${siteUrl}#webpage`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CafeOrCoffeeShop',
        '@id': businessId,
        name: siteName,
        alternateName: 'カフェ ルースト',
        url: siteUrl,
        mainEntityOfPage: { '@id': pageId },
        description: '横浜・戸部町で、蕎麦粉のカスタマイズガレット、手作りスイーツ、コーヒーやワインを楽しめる14席のカフェ。定休日は毎週火曜日・第1月曜日。祝日は営業時間の変動があります。',
        telephone: '+81-90-7914-7940',
        address: {
          '@type': 'PostalAddress',
          postalCode: '220-0042',
          addressRegion: '神奈川県',
          addressLocality: '横浜市西区',
          streetAddress: '戸部町4丁目151-5',
          addressCountry: 'JP',
        },
        image: imageUrls,
        hasMap: mapUrl,
        hasMenu: `${siteUrl}#food`,
        sameAs: [instagram],
        servesCuisine: ['カフェ', 'ガレット'],
        paymentAccepted: ['現金', 'クレジットカード', '電子マネー', 'QRコード決済'],
        smokingAllowed: false,
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map(day => `https://schema.org/${day}`),
            opens: '11:00',
            closes: '21:00',
          },
          { '@type': 'OpeningHoursSpecification', dayOfWeek: 'https://schema.org/Sunday', opens: '11:00', closes: '18:00' },
          { '@type': 'OpeningHoursSpecification', dayOfWeek: 'https://schema.org/Tuesday', opens: '00:00', closes: '00:00' },
        ],
        specialOpeningHoursSpecification: firstMondayClosures(),
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: siteUrl,
        name: siteName,
        alternateName: ['カフェ ルースト', 'cafe Roost（カフェ ルースト）'],
        inLanguage: 'ja-JP',
        publisher: { '@id': businessId },
      },
      {
        '@type': 'WebPage',
        '@id': pageId,
        url: siteUrl,
        name: pageTitle,
        description: pageDescription,
        inLanguage: 'ja-JP',
        isPartOf: { '@id': websiteId },
        mainEntity: { '@id': businessId },
        primaryImageOfPage: { '@type': 'ImageObject', contentUrl: imageUrls[0] },
      },
    ],
  };
}
