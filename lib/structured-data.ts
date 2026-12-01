import { alterationCategories, alterations } from '../content/alterations.ts';
import { business } from '../content/business.ts';
import { absoluteUrl } from './paths.ts';
import { site } from './site.ts';

/**
 * LocalBusiness JSON-LD derived from site.config.json, content/business.ts and content/alterations.ts.
 */
export function businessStructuredData() {
  const url = absoluteUrl('/');
  const openDays = business.hours
    .filter((entry) => entry.opens && entry.closes)
    .map((entry) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: `https://schema.org/${entry.day}`,
      opens: entry.opens,
      closes: entry.closes,
    }));

  const itemListElement = alterationCategories.map((category) => ({
    '@type': 'OfferCatalog',
    name: category.name,
    itemListElement: alterations
      .filter((item) => item.category === category.id)
      .map((item) => ({
        '@type': 'Offer',
        availability: item.available
          ? 'https://schema.org/InStock'
          : 'https://schema.org/OutOfStock',
        itemOffered: {
          '@type': 'Service',
          name: item.name,
          description: item.description,
        },
        priceSpecification: {
          '@type': 'PriceSpecification',
          priceCurrency: business.currency,
          minPrice: item.priceFrom,
          maxPrice: item.priceTo ?? item.priceFrom,
        },
      })),
  }));

  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    additionalType: 'https://en.wikipedia.org/wiki/Tailor',
    name: site.name,
    description: site.description,
    email: business.email,
    ...(business.phone ? { telephone: business.phone } : {}),
    ...(business.address
      ? {
          address: {
            '@type': 'PostalAddress',
            streetAddress: business.address,
          },
        }
      : {}),
    ...(url ? { url } : {}),
    ...(openDays.length > 0 ? { openingHoursSpecification: openDays } : {}),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Alterations & guide prices',
      itemListElement,
    },
  };
}

/** Prevent content containing a closing script tag from escaping JSON-LD. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
