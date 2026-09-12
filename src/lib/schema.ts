import { BUSINESS_INFO, FAQS, HOURS, SERVICES } from '../data';

/**
 * Structured data for the page, built from the same constants the page renders
 * so the two cannot disagree.
 *
 * Injected into the static HTML at build time rather than rendered by React:
 * crawlers that do not execute JavaScript — which includes most of the AI
 * answer engines — would otherwise never see it.
 *
 * Deliberately omits aggregateRating. Review counts are unconfirmed here, and
 * self-serving review markup on your own site is against Google's structured
 * data guidelines regardless.
 */
export function buildSchema() {
  const business = {
    '@type': 'AutoBodyShop',
    '@id': `${BUSINESS_INFO.url}/#business`,
    name: BUSINESS_INFO.name,
    url: BUSINESS_INFO.url,
    telephone: `+1-${BUSINESS_INFO.phone}`,
    email: BUSINESS_INFO.email,
    image: `${BUSINESS_INFO.url}/images/hero.webp`,
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS_INFO.street,
      addressLocality: BUSINESS_INFO.city,
      addressRegion: BUSINESS_INFO.region,
      postalCode: BUSINESS_INFO.postalCode,
      addressCountry: BUSINESS_INFO.country,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: BUSINESS_INFO.geo.latitude,
      longitude: BUSINESS_INFO.geo.longitude,
    },
    openingHoursSpecification: HOURS.map((block) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [...block.days],
      opens: block.opens,
      closes: block.closes,
    })),
    areaServed: BUSINESS_INFO.areas.map((area) => ({
      '@type': 'City',
      name: area,
    })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Collision repair services',
      itemListElement: SERVICES.map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.title,
          description: service.benefit,
        },
      })),
    },
  };

  const faq = {
    '@type': 'FAQPage',
    '@id': `${BUSINESS_INFO.url}/#faq`,
    mainEntity: FAQS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  const website = {
    '@type': 'WebSite',
    '@id': `${BUSINESS_INFO.url}/#website`,
    url: BUSINESS_INFO.url,
    name: BUSINESS_INFO.name,
    publisher: { '@id': `${BUSINESS_INFO.url}/#business` },
    inLanguage: 'en-CA',
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [business, website, faq],
  };
}
