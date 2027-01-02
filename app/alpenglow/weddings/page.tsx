import AalCoreGuidePage, { aalCoreMetadata } from '@/components/alpenglow/AalCoreGuidePage'
import { AAL_WEDDINGS } from '@/lib/aal-core-pages'

export const metadata = aalCoreMetadata(AAL_WEDDINGS)

export default function WeddingsPage() {
  return <AalCoreGuidePage page={AAL_WEDDINGS} />
}
