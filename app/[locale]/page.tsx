import { getTranslations } from 'next-intl/server';
import type { Locale } from '@/app/lib/types';
import HeroImage from '../components/HeroImage';
import { HERO_SLIDES_SEMINYAK, HERO_VIDEO_SEMINYAK } from '../lib/data/heroImages';
import { IntroSection } from '../components/homepage/IntroSection';
import { AccomodationSection } from '../components/homepage/AccomodationSection';
import { WeddingAndEventsSection } from '../components/homepage/WeddingAndEventsSection';
import { WellnessSection } from '../components/homepage/WellnessSection';
import { GallerySection } from '../components/homepage/GallerySection';
import { ExclusiveOfferSection } from '../components/homepage/ExclusiveOfferSection';
import { offers } from '../lib/data/offers';
import { SocialSection } from '../components/homepage/SocialSection';
import { MapSection } from '../components/homepage/MapSection';
import { ReviewSection } from '../components/homepage/ReviewSection';

const IMAGES_DATA = {
  avif: {
    src1280: 'https://seminyak.hotelindigo.com/_app/immutable/assets/slideshow-2.BDvNC4ig.avif',
    src640: 'https://seminyak.hotelindigo.com/_app/immutable/assets/slideshow-2.Bdn4FSJj.avif',
    src400: 'https://seminyak.hotelindigo.com/_app/immutable/assets/slideshow-2.D4K_AajW.avif',
  },
  webp: {
    src1280: 'https://seminyak.hotelindigo.com/_app/immutable/assets/slideshow-2.GRq84JnV.webp',
    src640: 'https://seminyak.hotelindigo.com/_app/immutable/assets/slideshow-2.DOI5bQHe.webp',
    src400: 'https://seminyak.hotelindigo.com/_app/immutable/assets/slideshow-2.FZMjpmxf.webp',
  },
  png: {
    src1280: 'https://seminyak.hotelindigo.com/_app/immutable/assets/slideshow-2.BCv-Awm_.png',
    src640: 'https://seminyak.hotelindigo.com/_app/immutable/assets/slideshow-2.CwwNlYyg.png',
    src400: 'https://seminyak.hotelindigo.com/_app/immutable/assets/slideshow-2.C-m42D1v.png',
  },
  alt: 'Hotel Indigo - Bali Seminyak Beach',
};

export default async function HomePage(props: { params: Promise<{ locale: Locale }> }) {
  const params = await props.params;
  const { locale } = params;
  const t = await getTranslations('homepage.intro');

  const mainHeading = (
    <>
      {t('aboutHeading')
        .split('\n')
        .map((line, i) => (
          <span key={i}>
            {line}
            {i < 2 && <br />}
          </span>
        ))}
    </>
  );

  return (
    <div>
      <HeroImage
        enable360
        enableBookWidget
        images={HERO_SLIDES_SEMINYAK}
        video={HERO_VIDEO_SEMINYAK}
        isAnimated
      />
      {/* Hero Section */}
      <section>
        <div className="container">
          <IntroSection
            exploreHref="/about-us/"
            imageData={IMAGES_DATA}
            mainHeading={mainHeading}
            aboutHeading={t('aboutHeading')}
            description={t('description')}
          />
        </div>
      </section>

      <AccomodationSection />

      <WeddingAndEventsSection />

      <WellnessSection locale={locale} />

      <ExclusiveOfferSection offers={offers} />

      <GallerySection />

      <SocialSection />

      <MapSection />

      <ReviewSection />
    </div>
  );
}
