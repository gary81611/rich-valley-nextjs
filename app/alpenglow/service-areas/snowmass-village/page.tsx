import AalCoreGuidePage, { aalCoreMetadata } from '@/components/alpenglow/AalCoreGuidePage'
import { AAL_SNOWMASS } from '@/lib/aal-core-pages'

export const metadata = aalCoreMetadata(AAL_SNOWMASS)

export default function SnowmassVillageServiceAreaPage() {
  return <AalCoreGuidePage page={AAL_SNOWMASS} />
}
