import { business, faqs, priceTabs, SITE_URL } from './data/pixiephone.ts';

export const localBusinessJsonLd = {
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'ElectronicsStore'],
  additionalType: 'https://www.productontology.org/id/Mobile_phone_repair',
  name: business.name,
  url: SITE_URL,
  image: `${SITE_URL}images/hero-workshop.jpg`,
  logo: `${SITE_URL}images/icon-192.png`,
  telephone: business.phoneTel,
  email: business.email,
  priceRange: '€€',
  currenciesAccepted: 'EUR',
  paymentAccepted: business.payments.join(', '),
  address: {
    '@type': 'PostalAddress',
    streetAddress: business.addressLine,
    addressLocality: business.city,
    postalCode: business.postalCode,
    addressRegion: business.region,
    addressCountry: business.country,
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 43.4116,
    longitude: 5.3142,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '20:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Saturday', 'Sunday'],
      opens: '09:00',
      closes: '17:00',
    },
  ],
  areaServed: [
    { '@type': 'City', name: 'Les Pennes-Mirabeau' },
    { '@type': 'City', name: 'Vitrolles' },
    { '@type': 'City', name: 'Aix-en-Provence' },
    { '@type': 'City', name: 'Marseille' },
    { '@type': 'Place', name: 'Plan de Campagne' },
  ],
  sameAs: [business.facebook],
  description:
    'Pixie Phone répare téléphones, tablettes, consoles, ordinateurs et drones toutes marques aux Pennes-Mirabeau. Réparateur labellisé QualiRépar, bonus réparation -25 €, diagnostic et devis gratuit.',
  knowsAbout: [
    'réparation téléphone Les Pennes-Mirabeau',
    'réparation iPhone Plan de Campagne',
    'réparateur QualiRépar 13170',
    'remplacement écran iPhone Vitrolles',
    'réparation téléphone Aix-en-Provence',
    'réparation téléphone Marseille',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Tarifs réparation Pixie Phone',
    itemListElement: priceTabs.flatMap((tab) =>
      tab.rows.map((row) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: `${tab.label} — ${row.label}`,
        },
        priceCurrency: 'EUR',
        description: row.price,
      })),
    ),
  },
};

export const faqPageJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.a,
    },
  })),
};
