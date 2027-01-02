import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { describe, it } from 'node:test'
import { HOME_FAQ_LIMIT, homeFaqPageJsonLd, selectHomeFaqs } from '../lib/aal-home-faq.ts'
import { AAL_HOME } from '../lib/aal-core-pages.ts'

describe('AAL home FAQ list', () => {
  it('keeps the seven spec questions and preserves order', () => {
    const visible = selectHomeFaqs(AAL_HOME.faqs)
    assert.equal(HOME_FAQ_LIMIT, 7)
    assert.equal(visible.length, 7)
    assert.deepEqual(visible, AAL_HOME.faqs)
  })

  it('builds one FAQPage whose questions match the visible seven', () => {
    const schema = homeFaqPageJsonLd(AAL_HOME.faqs)
    assert.equal(schema['@type'], 'FAQPage')
    assert.equal(schema.mainEntity.length, 7)
    assert.deepEqual(
      schema.mainEntity.map((item) => ({ q: item.name, a: item.acceptedAnswer.text })),
      AAL_HOME.faqs,
    )
    const json = JSON.stringify(schema)
    assert.equal(json.match(/"@type":"FAQPage"/g)?.length, 1)
  })

  it('home renders that same list and links the rest to /faq', () => {
    const source = readFileSync(new URL('../app/alpenglow/ALPHomeClient.tsx', import.meta.url), 'utf8')
    assert.match(source, /const visibleFaqs = AAL_HOME\.faqs/)
    assert.match(source, /const faqSchema = homeFaqPageJsonLd\(visibleFaqs\)/)
    assert.match(source, /visibleFaqs\.map/)
    assert.match(source, /href="\/faq">All questions/)
    assert.equal(source.match(/FAQPage/g), null)
  })
})
