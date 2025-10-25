import { PageParams } from '@/app/lib/types'
import { awards } from '@/app/lib/data/awards'
import AwardsSection from './components/AwardsSection'

export default async function AwardsPage({ params }: PageParams) {
  const { locale } = await params
  return (
    <div>
      <AwardsSection awardsData={awards} />
    </div>
  )
}
