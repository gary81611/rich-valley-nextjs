import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { describe, it } from 'node:test'

function read(path: string): string {
  return readFileSync(new URL(path, import.meta.url), 'utf8')
}

const pages = [
  {
    file: '../app/alpenglow/aspen-airport-closure-2027/page.tsx',
    title: 'Aspen Airport Closure 2027: Private Car & Transfer Guide',
    description:
      'Aspen Airport (ASE) closes April 4 to Nov 19, 2027. Book private door-to-door car service from EGE, DEN, GJT, and RIL with Aspen Alpenglow. 970-315-6111.',
    h1: 'Aspen Airport Closure 2027: Getting to Aspen by Private Car',
    faqCount: 7,
  },
  {
    file: '../app/alpenglow/airport-transfers/denver-den-to-aspen/page.tsx',
    title: 'Denver Airport (DEN) to Aspen Private Car Service | $1,375',
    description:
      'Private car & limo service from Denver Airport (DEN) to Aspen. $1,375 all-inclusive Suburban, $1,600 Transit van. Starlink WiFi, 24/7. Call 970-315-6111.',
    h1: 'Denver International Airport (DEN) to Aspen Private Car Service',
    faqCount: 7,
  },
  {
    file: '../app/alpenglow/airport-transfers/eagle-ege-to-aspen/page.tsx',
    title: 'Eagle Airport (EGE) to Aspen Private Car Service | $720',
    description:
      'Private door-to-door car service from Eagle Airport (EGE) to Aspen & Snowmass. $720 Suburban, $1,200 Transit van. Skip the shared shuttle. 970-315-6111.',
    h1: 'Eagle County Regional Airport (EGE) to Aspen Private Car Service',
    faqCount: 7,
  },
  {
    file: '../app/alpenglow/airport-transfers/grand-junction-gjt-to-aspen/page.tsx',
    title: 'Grand Junction Airport (GJT) to Aspen Private Car | $950',
    description:
      'Private car service from Grand Junction Airport (GJT) to Aspen. $950 all-inclusive Suburban, 24/7, Starlink WiFi, West Star FBO pickups. Call 970-315-6111.',
    h1: 'Grand Junction Regional Airport (GJT) to Aspen Private Car Service',
    faqCount: 6,
  },
] as const

const allowedPrices = new Set(['$720', '$1,200', '$1,375', '$1,600', '$950', '$69', '$50', '$100'])

describe('AAL 2027 airport closure pages', () => {
  for (const page of pages) {
    it(`${page.file} uses the spec title, meta, H1, call CTA, and FAQ count`, () => {
      const src = read(page.file)
      assert.match(src, new RegExp(`title = '${page.title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}'`))
      assert.match(src, new RegExp(page.description.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')))
      assert.match(src, new RegExp(`h1 = '${page.h1.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}'`))
      assert.match(src, /tel:\+19703156111|callCta=/)
      assert.match(src, /callCta=/)
      assert.equal((src.match(/question:/g) || []).length, page.faqCount)
      assert.doesNotMatch(src, /CONFIRM WITH KIT/)
      assert.doesNotMatch(src, /[—–]/)
      assert.doesNotMatch(src, /PostalAddress|AggregateRating|"Review"/)
      const prices = src.match(/\$[\d,]+/g) || []
      for (const price of prices) {
        assert.ok(allowedPrices.has(price), `${page.file} published unexpected price ${price}`)
      }
    })
  }

  it('emits one FAQPage from AalGuidePage and none from the AAL layout', () => {
    const guide = read('../components/alpenglow/AalGuidePage.tsx')
    const layout = read('../app/alpenglow/layout.tsx')
    assert.equal((guide.match(/'@type': 'FAQPage'/g) || []).length, 1)
    assert.doesNotMatch(layout, /FAQPage/)
  })

  it('adds the GJT route to the hub and sitemap without changing top nav', () => {
    const hub = read('../app/alpenglow/[...slug]/page.tsx')
    const sitemap = read('../app/api/sitemap/route.ts')
    const nav = read('../components/alpenglow/ALPNav.tsx')
    const home = read('../app/alpenglow/ALPHomeClient.tsx')
    assert.match(hub, /\/airport-transfers\/grand-junction-gjt-to-aspen/)
    assert.match(hub, /\/aspen-airport-closure-2027/)
    assert.match(sitemap, /\/airport-transfers\/grand-junction-gjt-to-aspen/)
    assert.match(home, /href="\/aspen-airport-closure-2027"/)
    assert.doesNotMatch(nav, /aspen-airport-closure-2027/)
    assert.doesNotMatch(nav, /grand-junction-gjt-to-aspen/)
  })
})
