export default function OrganizationSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'LocalBusiness'],
    name: 'Le Prince Egyptien',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'https://princeegyptien.ma',
    logo: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://princeegyptien.ma'}/images/logo.png`,
    description: 'Votre partenaire de confiance pour vos projets de construction résidentiels, commerciaux et industriels au Maroc.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Brest',
      addressRegion: 'Bretagne',
      addressCountry: 'FR',
      streetAddress: '8 rue du Béarn',
      postalCode: '2900',
    },
    telephone: '0751072938',
    email: 'contact@prince-egyptien.com',
    areaServed: [
      { '@type': 'Country', name: 'France' },
    ],
    sameAs: [
      'https://www.instagram.com/prince.egyptien',
      'https://www.facebook.com/princeegyptien',
    ],
    foundingDate: '2005',
    numberOfEmployees: { '@type': 'QuantitativeValue', value: 120 },
    currencyAccepted: 'MAD',
    priceRange: '$$',
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
