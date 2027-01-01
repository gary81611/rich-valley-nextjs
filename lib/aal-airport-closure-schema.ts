const AAL_URL = 'https://aspenalpenglowlimousine.com'
const AAL_ORG_ID = `${AAL_URL}/#organization`

type City = { '@type': 'City'; name: string }

function cities(names: string[]): City[] {
  return names.map((name) => ({ '@type': 'City', name }))
}

export function aalAirportServiceJsonLd(input: {
  name: string
  serviceType: string
  path: string
  areaServed: string[]
  offers?: { name: string; price: string }[]
}): Record<string, unknown> {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: input.name,
    serviceType: input.serviceType,
    url: `${AAL_URL}${input.path}`,
    provider: { '@id': AAL_ORG_ID },
    areaServed: cities(input.areaServed),
  }
  if (input.offers && input.offers.length > 0) {
    schema.offers = input.offers.map((offer) => ({
      '@type': 'Offer',
      name: offer.name,
      price: offer.price,
      priceCurrency: 'USD',
    }))
  }
  return schema
}
