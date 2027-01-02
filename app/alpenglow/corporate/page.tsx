import AalCoreGuidePage, { aalCoreMetadata } from '@/components/alpenglow/AalCoreGuidePage'
import { AAL_CORPORATE_PAGE } from '@/lib/aal-core-pages'
import { AAL_CORPORATE } from '@/lib/gsc-page2-copy'

const pageUrl = 'https://aspenalpenglowlimousine.com/corporate'

export const metadata = {
  ...aalCoreMetadata(AAL_CORPORATE_PAGE),
  title: AAL_CORPORATE.title,
  description: AAL_CORPORATE.description,
  alternates: { canonical: pageUrl },
  openGraph: {
    ...aalCoreMetadata(AAL_CORPORATE_PAGE).openGraph,
    title: AAL_CORPORATE.title,
    description: AAL_CORPORATE.description,
    url: pageUrl,
  },
}

export default function CorporatePage() {
  return <AalCoreGuidePage page={AAL_CORPORATE_PAGE} />
}
