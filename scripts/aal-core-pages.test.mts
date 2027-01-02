import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { describe, it } from 'node:test'
import {
  AAL_ASPEN_CAR_SERVICE,
  AAL_BASALT,
  AAL_CORPORATE_PAGE,
  AAL_CORE_PAGES,
  AAL_HOME,
  AAL_SNOWMASS,
  AAL_WEDDINGS,
} from '../lib/aal-core-pages.ts'

function read(path: string): string {
  return readFileSync(new URL(path, import.meta.url), 'utf8')
}

const allowedPrices = new Set([
  '$100',
  '$150',
  '$210',
  '$235',
  '$240',
  '$250',
  '$270',
  '$720',
  '$850',
  '$950',
  '$1,200',
  '$1,375',
  '$1,475',
  '$1,600',
])

describe('AAL core page copy', () => {
  it('keeps spec titles, descriptions, and H1s within length and without dashes', () => {
    const pages = [
      { title: AAL_HOME.title, description: AAL_HOME.description, h1: AAL_HOME.h1 },
      AAL_ASPEN_CAR_SERVICE,
      AAL_WEDDINGS,
      AAL_CORPORATE_PAGE,
      AAL_BASALT,
      AAL_SNOWMASS,
    ]
    for (const page of pages) {
      assert.ok(page.title.length <= 60, `${page.title} is ${page.title.length}`)
      assert.ok(page.description.length <= 155, `${page.description} is ${page.description.length}`)
      assert.ok(page.h1.length > 0)
      assert.doesNotMatch(`${page.title} ${page.description} ${page.h1}`, /[—–]/)
    }
    assert.doesNotMatch(AAL_ASPEN_CAR_SERVICE.title, /Limo/i)
    assert.doesNotMatch(AAL_ASPEN_CAR_SERVICE.h1, /Limo/i)
    assert.match(AAL_HOME.title, /Limo/)
  })

  it('publishes only live prices and omits confirm-with-kit items', () => {
    const blob = JSON.stringify({ AAL_HOME, AAL_CORE_PAGES })
    assert.doesNotMatch(blob, /CONFIRM WITH KIT/)
    assert.doesNotMatch(blob, /[—–]/)
    assert.doesNotMatch(blob, /streetAddress|AggregateRating|"Review"/)
    const prices = blob.match(/\$[\d,]+/g) || []
    for (const price of prices) {
      assert.ok(allowedPrices.has(price), `unexpected price ${price}`)
    }
  })

  it('gives each rebuilt guide page one FAQ list that can feed one FAQPage', () => {
    for (const page of AAL_CORE_PAGES) {
      assert.ok(page.faqs.length >= 6)
      assert.equal(page.serviceJsonLd['@type'], 'Service')
      assert.equal((page.serviceJsonLd.provider as { '@id': string })['@id'], 'https://aspenalpenglowlimousine.com/#organization')
      assert.equal(JSON.stringify(page.serviceJsonLd).includes('LocalBusiness'), false)
    }
    assert.equal(AAL_HOME.faqs.length, 7)
  })
})

describe('AAL core page wiring', () => {
  it('uses dedicated routes, one FAQPage source, and no standalone LocalBusiness on the three service-area pages', () => {
    const aspen = read('../app/alpenglow/service-areas/aspen/page.tsx')
    const basalt = read('../app/alpenglow/service-areas/basalt/page.tsx')
    const snowmass = read('../app/alpenglow/service-areas/snowmass-village/page.tsx')
    const slug = read('../app/alpenglow/service-areas/[slug]/page.tsx')
    const guide = read('../components/alpenglow/AalGuidePage.tsx')
    const layout = read('../app/alpenglow/layout.tsx')
    const home = read('../app/alpenglow/ALPHomeClient.tsx')
    assert.match(aspen, /AAL_ASPEN_CAR_SERVICE/)
    assert.match(basalt, /AAL_BASALT/)
    assert.match(snowmass, /AAL_SNOWMASS/)
    assert.equal((guide.match(/'@type': 'FAQPage'/g) || []).length, 1)
    assert.doesNotMatch(layout, /FAQPage/)
    assert.doesNotMatch(slug, /LocalBusiness/)
    assert.match(home, /AAL_HOME\.faqs/)
    assert.match(home, /April 4 to Nov 19, 2027/)
    assert.doesNotMatch(home, /April 4 – Nov 19, 2027/)
    assert.equal((home.match(/FAQPage/g) || []).length, 0)
  })

  it('adds wedding, snowmass, and airport links required by the spec', () => {
    const copy = read('../lib/gsc-page2-copy.ts')
    const schema = read('../lib/schema/aal-organization.json')
    assert.match(copy, /planning-a-wedding-in-aspen-transportation-logistics/)
    assert.match(copy, /aspen-wedding-transportation-luxury-limousine-service/)
    assert.match(copy, /wedding-transportation-aspen-guide/)
    assert.match(copy, /\/weddings/)
    assert.match(JSON.stringify(AAL_CORE_PAGES), /\/airport-transfers\/grand-junction-gjt-to-aspen/)
    assert.match(schema, /Aspen to Woody Creek, Chevrolet Suburban/)
    assert.doesNotMatch(schema, /—/)
  })
})
