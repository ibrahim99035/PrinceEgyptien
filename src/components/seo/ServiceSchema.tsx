interface ServiceSchemaProps {
  name: string;
  description: string;
  url: string;
  price?: number;
  priceUnit?: string;
  category?: string;
}

export default function ServiceSchema({ name, description, url, price, priceUnit, category }: ServiceSchemaProps) {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    url,
    provider: {
      '@type': 'Organization',
      name: 'Le Prince Egyptien',
    },
    areaServed: { '@type': 'Country', name: 'Maroc' },
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceUrl: url,
    },
  };

  if (category) {
    schema.category = category;
  }

  if (price !== undefined && price > 0) {
    schema.hasOfferCatalog = {
      '@type': 'OfferCatalog',
      name: name,
      itemListElement: [
        {
          '@type': 'Offer',
          price: price,
          priceCurrency: priceUnit || 'MAD',
        },
      ],
    };
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
