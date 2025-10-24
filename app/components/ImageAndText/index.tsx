import { ReactNode } from 'react';
import styles from './ImageAndText.module.css';
import { Swiper } from 'swiper/react';
import { SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';

type ImagePosition = 'left' | 'right';

interface CTAButton {
  text: string;
  url: string;
}

interface ImageAndTextProps {
  images: {
    src: string;
    alt: string;
  }[];
  content: {
    title?: string;
    description?: string | ReactNode;
  };
  cta?: CTAButton;
  extraContent?: ReactNode;
  imagePosition?: ImagePosition;
  variant?: 'default' | 'inverted';
}

export const Slider = () => {
  return (
    <Swiper
      spaceBetween={50}
      onSlideChange={() => console.log('slide change')}
      onSwiper={(swiper: SwiperType) => console.log(swiper)}
      onSwiper={(swiper) => console.log(swiper)}
    >
      <SwiperSlide>Slide 1</SwiperSlide>
      <SwiperSlide>Slide 2</SwiperSlide>
      <SwiperSlide>Slide 3</SwiperSlide>
      <SwiperSlide>Slide 4</SwiperSlide>
      ...
    </Swiper>
  );
};

export default function ImageAndText({
  images,
  content,
  cta,
  extraContent,
  imagePosition = 'left',
  variant = 'default',
}: ImageAndTextProps) {
  const containerClass = `${styles.container} ${styles[`container--${imagePosition}`]} ${styles[`container--${variant}`]}`;

  const isSingleImage = images.length === 1;

  return (
    <div className={containerClass}>
      {/* Image Section */}
      <div className={styles.imageWrapper}>
        {isSingleImage ? (
          <img src={images[0].src} alt={images[0].alt} className={styles.image} />
        ) : (
          <Swiper
            spaceBetween={50}
            slidesPerView={3}
            onSlideChange={() => console.log('slide change')}
            onSwiper={(swiper) => console.log(swiper)}
          >
            {images.map((image, index) => (
              <SwiperSlide key={image.src}>
                <img src={image.src} alt={image.alt} className={styles.image} />
              </SwiperSlide>
            ))}
          </Swiper>
        )}
      </div>

      {/* Content Section */}
      <div className={styles.contentWrapper}>
        <div className={styles.content}>
          {content.title && <h2 className={styles.title}>{content.title}</h2>}
          {content.description && <div className={styles.description}>{content.description}</div>}

          {/* Extra Content */}
          {extraContent && <div className={styles.extraContent}>{extraContent}</div>}

          {/* CTA Button */}
          {cta && (
            <a href={cta.url} className={styles.ctaButton}>
              {cta.text}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
