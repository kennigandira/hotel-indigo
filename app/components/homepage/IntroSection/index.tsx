'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';
import { useParallax } from '@/app/hooks/useParallax';
import styles from './IntroSection.module.css';

interface ImageSources {
  src1280: string;
  src640: string;
  src400: string;
}

interface IntroSectionProps {
  mainHeading: string | React.ReactNode;
  aboutHeading: string;
  description: string;
  exploreHref: string;
  imageData: {
    avif: ImageSources;
    webp: ImageSources;
    png: ImageSources;
    alt: string;
  };
}

export function IntroSection({
  mainHeading,
  aboutHeading,
  description,
  exploreHref,
  imageData,
}: IntroSectionProps) {
  const t = useTranslations('common');
  const parallax = useParallax({ speed: 0.25, direction: 'down' });

  return (
    <section className="py-12 sm:py-24">
      <div className="container mx-auto flex flex-col md:flex lg:grid lg:grid-cols-3">
        {/* Left Content: Heading and Image */}
        <div className="flex flex-col md:flex lg:grid lg:grid-cols-2 items-center col-span-2">
          {/* Main Heading */}
          <div>
            <h1 className="hidden sm:hidden md:hidden lg:block text-[1.3rem] sm:text-[1.8rem] lg:text-[2.2rem] xl:text-[2.8rem] leading-[1.3em] md:text-center lg:text-left font-primary font-light text-primary uppercase md:pb-[30px] lg:pb-0 lg:pr-2">
              {mainHeading}
            </h1>
            <h1 className="block sm:block md:block lg:hidden text-[1.4rem] mb-[30px] leading-[1.3em] text-center font-primary font-light text-primary uppercase sm:pr-2">
              {mainHeading}
            </h1>
          </div>

          {/* Image and Decorative Box */}
          <div className="relative">
            <picture>
              {/* AVIF Source */}
              <source
                sizes="(min-width:1920px) 1280px, (min-width:1080px) 640px, (min-width:768px) 400px"
                type="image/avif"
                srcSet={`${imageData.avif.src1280} 1280w, ${imageData.avif.src640} 640w, ${imageData.avif.src400} 400w`}
              />
              {/* WebP Source */}
              <source
                sizes="(min-width:1920px) 1280px, (min-width:1080px) 640px, (min-width:768px) 400px"
                type="image/webp"
                srcSet={`${imageData.webp.src1280} 1280w, ${imageData.webp.src640} 640w, ${imageData.webp.src400} 400w`}
              />
              {/* PNG Source (Fallback) */}
              <source
                sizes="(min-width:1920px) 1280px, (min-width:1080px) 640px, (min-width:768px) 400px"
                type="image/png"
                srcSet={`${imageData.png.src1280} 1280w, ${imageData.png.src640} 640w, ${imageData.png.src400} 400w`}
              />
              {/* Fallback Image */}
              <img
                height={300}
                width={300}
                alt={imageData.alt}
                loading="lazy"
                className={`${styles.introImage} h-[300px] sm:h-[400px] lg:h-[500px] xl:h-[600px] w-[60%] sm:w-full rounded-tl-[100px] sm:rounded-tl-[150px] lg:rounded-tl-[150px] xl:rounded-tl-[200px] object-cover relative z-2 ml-[25px] sm:ml-[unset]`}
                src={imageData.png.src1280}
              />
            </picture>

            {/* Decorative Box */}
            <div
              ref={parallax.ref}
              style={parallax.style}
              className={`${styles.introBox} absolute z-1 w-[200px] h-[250px] md:w-[250px] md:h-[300px] lg:w-[300px] lg:h-[400px] bg-primary block right-0 sm:-right-[50px] top-[55%] sm:top-[45%] mr-[25px] sm:mr-[unset]`}
            />
          </div>
        </div>

        {/* Right Content: About Section */}
        <div className="font-primary mt-[100px] sm:mt-0 sm:pl-[100px] md:pl-0 lg:pl-[100px] pt-0 md:pt-20 lg:pt-0">
          <h2 className="text-primary text-[1.4rem] sm:text-[2rem] lg:text-[2rem] xl:text-[2.2rem] leading-[1.3] uppercase font-light text-center md:text-center lg:text-left">
            {aboutHeading}
          </h2>
          <p className="mt-5 font-light text-[.9rem] text-body text-center lg:text-left">
            {description}
          </p>
          <div className="mt-5 flex md:flex justify-center lg:inline-block">
            <Link
              className="bg-primary text-white text-[.7rem] px-[25px] py-2.5 rounded-full uppercase transition duration-300 ease-in-out inline-block mt-5 transform hover:bg-secondary hover:shadow-[0px_0px_52px_18px_rgba(0,0,0,0.1)] hover:-translate-y-1"
              href={exploreHref}
            >
              {t('exploreMore')}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
