import AalCoreGuidePage, { aalCoreMetadata } from '@/components/alpenglow/AalCoreGuidePage'
import { AAL_BASALT } from '@/lib/aal-core-pages'

export const metadata = aalCoreMetadata(AAL_BASALT)

export default function BasaltServiceAreaPage() {
  return <AalCoreGuidePage page={AAL_BASALT} />
}
