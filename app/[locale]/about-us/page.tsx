import { PageParams } from '@/app/lib/types';
import { localAttractions } from '@/app/lib/data/misc';
import HeroImage from '@/app/components/HeroImage';
import { Intro } from './components/Intro';
import { AroundSeminyak } from './components/AroundSeminyak';
import { SEMINYAK_ATTRACTIONS } from '@/app/lib/data/attractions';

export default async function AboutUsPage({ params }: PageParams) {
  const { locale } = await params;

  return (
    <div>
      <HeroImage title="HOTEL INDIGO BALI SEMINYAK BEACH" subtitle="ABOUT US & NEIGHBORHOOD" />
      <Intro />
      <AroundSeminyak attractions={SEMINYAK_ATTRACTIONS} locale={locale} />
    </div>
  );
}
