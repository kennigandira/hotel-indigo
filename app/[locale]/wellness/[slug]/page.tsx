import { DynamicPageParams } from '@/app/lib/types';
import { facilities } from '@/app/lib/data/facilities';
import HeroImage from '@/app/components/HeroImage';
import { Intro } from '../components/Intro';
import { ImageGallery } from '../components/ImageGallery';
import { SpaOffers } from '../components/SpaOffers';
import { SpaAwards } from '../components/SpaAwards';
import { SpecialActivities } from '../components/SpecialActivities';
import { ResortActivities } from '../components/ResortActivities';
import spaImage from '../components/Intro/spa.png';
import healthImage from '../components/Intro/health.png';

const getIntroImage = (type: string) => {
  return type === 'spa' ? spaImage : healthImage;
};

export function generateStaticParams({ params }: { params: { locale: string } }) {
  return facilities.map((f) => ({
    locale: params.locale,
    slug: f.slug,
  }));
}

export default async function WellnessDetailPage({ params }: DynamicPageParams) {
  const { slug, locale } = await params;

  const facilityData = facilities.find((f) => f.slug === slug);

  if (!facilityData) {
    return <div>Wellness facility not found</div>;
  }

  const heroImage = facilityData.heroImage ? [facilityData.heroImage] : [];

  return (
    <div>
      <HeroImage
        title="RESTORE YOUR NATURAL BALANCE"
        subtitle="HEALTH & WELLNESS"
        images={heroImage}
        isAnimated
      />

      <Intro
        title={facilityData.name}
        description={facilityData.longDescription}
        imageUrl={getIntroImage(facilityData.type)}
        imageAlt="Health & Wellness"
        appointmentLink={facilityData.bookingUrl}
        menuLink={facilityData.menuUrl}
        appointmentButtonText={facilityData.type === 'spa' ? 'Spa Appointment' : 'Book Now'}
        menuButtonText={facilityData.type === 'spa' ? 'Sava Spa Menu' : 'Learn More'}
      />

      {facilityData.type === 'spa' && <SpaAwards />}

      <ImageGallery images={facilityData.images} />

      {facilityData.type === 'spa' && <SpaOffers locale={locale} />}

      {facilityData.type === 'activities' && (
        <>
          <SpecialActivities locale={locale} />
          {facilityData.activities && <ResortActivities activities={facilityData.activities} />}
        </>
      )}
    </div>
  );
}
