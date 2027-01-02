import type { Metadata } from 'next'
import AalGuidePage from '@/components/alpenglow/AalGuidePage'
import { AAL_OG_IMAGE } from '@/lib/aal-vehicles'
import { aalCorePageMetadata, type AalCorePage } from '@/lib/aal-core-pages'

export function aalCoreMetadata(page: AalCorePage): Metadata {
  const meta = aalCorePageMetadata(page)
  return {
    ...meta,
    openGraph: {
      ...meta.openGraph,
      images: [AAL_OG_IMAGE],
    },
  }
}

export default function AalCoreGuidePage({ page }: { page: AalCorePage }) {
  return (
    <AalGuidePage
      path={page.path}
      eyebrow={page.eyebrow}
      title={page.title}
      h1={page.h1}
      lede={page.lede}
      facts={page.facts}
      sections={page.sections}
      faqs={page.faqs}
      links={page.links}
      callCta="Call 970-315-6111"
      bookCta={{ href: '/reservations', label: 'Book Online' }}
      closingCallCta={page.closingCallCta}
      extraJsonLd={[page.serviceJsonLd]}
      ledeInHero
      faqHeading={page.faqHeading}
      closingBody={page.closingBody}
      crumbs={page.crumbs}
    />
  )
}
