export default function OrganizationSchema() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'LocalBusiness'],
    name: 'Prince Egyptien',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'https://princeegyptien.ma',
    logo: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://princeegyptien.ma'}/images/logo.png`,
    description: 'Votre partenaire de confiance pour vos projets de construction résidentiels, commerciaux et industriels au Maroc.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Casablanca',
      addressRegion: 'Casablanca-Settat',
      addressCountry: 'MA',
    },
    telephone: '+212 5XX XX XX XX',
    email: 'contact@prince-egyptien.ma',
    areaServed: [
      { '@type': 'City', name: 'Casablanca' },
      { '@type': 'City', name: 'Rabat' },
      { '@type': 'City', name: 'Marrakech' },
      { '@type': 'City', name: 'Tanger' },
      { '@type': 'Country', name: 'Maroc' },
    ],
    sameAs: [
      'https://www.linkedin.com/company/prince-egyptien',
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
