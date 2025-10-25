import { PageParams } from '@/app/lib/types';
import HeroImage from '@/app/components/HeroImage';
import { SitemapContent } from './components/SitemapContent';

export default async function SitemapPage({ params }: PageParams) {
  const { locale } = await params;

  return (
    <div>
      <HeroImage title="HOTEL INDIGO BALI SEMINYAK BEACH" subtitle="SITE MAP" />
      <SitemapContent locale={locale} />
    </div>
  );
}
