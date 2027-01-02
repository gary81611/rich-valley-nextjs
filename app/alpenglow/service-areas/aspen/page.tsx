import AalCoreGuidePage, { aalCoreMetadata } from '@/components/alpenglow/AalCoreGuidePage'
import { AAL_ASPEN_CAR_SERVICE } from '@/lib/aal-core-pages'

export const metadata = aalCoreMetadata(AAL_ASPEN_CAR_SERVICE)

export default function AspenCarServicePage() {
  return <AalCoreGuidePage page={AAL_ASPEN_CAR_SERVICE} />
}
