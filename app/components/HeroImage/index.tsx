'use client';

import { useState, useEffect, useRef } from 'react';
import type { HeroImageProps } from '@/app/lib/types';
import parse from 'html-react-parser';
import { Icon } from '@/app/components/Icon';
import styles from './HeroImage.module.css';
import { To360 } from './components/To360';
import { BookWidget } from './components/BookWidget';

const DEFAULT_IMAGE = '/default-hero-image.webp';
const SLIDESHOW_INTERVAL = 5000; // 5 seconds

export default function HeroImage({
  images = [],
  title,
  subtitle,
  video,
  isAnimated = true,
  enable360 = false,
  enableBookWidget = false,
}: HeroImageProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [background, setBackground] = useState(video ? 'video' : 'image');
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const slideshowTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Ensure we have at least a default image
  const slideImages = images.length > 0 ? images : [{ src: DEFAULT_IMAGE, alt: 'Hotel Indigo' }];

  // Handle slideshow auto-advance
  useEffect(() => {
    if (!isAnimated || background === 'video' || !isPlaying) {
      if (slideshowTimerRef.current) clearInterval(slideshowTimerRef.current);
      return;
    }

    slideshowTimerRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slideImages.length);
    }, SLIDESHOW_INTERVAL);

    return () => {
      if (slideshowTimerRef.current) clearInterval(slideshowTimerRef.current);
    };
  }, [isAnimated, background, isPlaying, slideImages.length]);

  // Handle video playback state
  useEffect(() => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.play();
    } else {
      videoRef.current.pause();
    }
  }, [isPlaying]);

  // Handle video mute state
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const toggleBackground = (background: 'video' | 'image') => {
    setBackground(background);
  };

  const currentImage = slideImages[currentSlide];

  return (
    <section className="relative h-[70vh] sm:h-screen w-full bg-slate-900">
      <div className={styles.hero}>
        {background === 'video' && video ? (
          <video
            ref={videoRef}
            className={styles.hero__video}
            autoPlay
            muted={isMuted}
            loop
            playsInline
          >
            <source src={video} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        ) : (
          <>
            {/* Image Slideshow */}
            <img
              key={currentSlide}
              src={currentImage.src}
              alt={currentImage.alt}
              className={styles.hero__image}
            />
          </>
        )}

        {video && (
          <div className={styles['hero__controls-container']}>
            <div className={styles.hero__controls}>
              <button
                className={styles['hero__control-btn']}
                onClick={() => toggleBackground(background === 'image' ? 'video' : 'image')}
                aria-label="Switch to static image"
                title="Switch to image"
              >
                <Icon name="camera" size="md" aria-label="Camera" />
              </button>

              <button
                className={styles['hero__control-btn']}
                onClick={togglePlayPause}
                aria-label={isPlaying ? 'Pause video' : 'Play video'}
                title={isPlaying ? 'Pause' : 'Play'}
              >
                <Icon name={isPlaying ? 'pause' : 'play'} size="md" aria-label={isPlaying ? 'Pause' : 'Play'} />
              </button>

              <button
                className={styles['hero__control-btn']}
                onClick={toggleMute}
                aria-label={isMuted ? 'Unmute' : 'Mute'}
                title={isMuted ? 'Unmute' : 'Mute'}
              >
                <Icon name={isMuted ? 'volume-mute' : 'volume-on'} size="md" aria-label={isMuted ? 'Muted' : 'Volume on'} />
              </button>
            </div>
          </div>
        )}

        {/* Text Overlay */}

        <div
          key={currentSlide}
          className={`${styles['hero__content']} after:content-[''] after:absolute after:bottom-0 after:block after:bg-gradient-bottom after:w-full after:h-[40%] before:content-[''] before:absolute before:top-0 before:block before:w-full before:h-[30%] before:bg-gradient-top`}
        >
          <div className="text-content text-center relative z-20">
            {(currentImage.subtitle || subtitle) && (
              <p
                className={`${styles['hero__subtitle']} uppercase text-[0.9rem] sm:text-[1.5rem] lg:text-[1.8rem] xl:text-[2rem] font-light leading-[100%]`}
              >
                {currentImage.subtitle ? parse(currentImage.subtitle) : subtitle}
              </p>
            )}
            {(currentImage.title || title) && (
              <p
                className={`${styles['hero__title']} uppercase font-bold text-[1.3rem] sm:text-[1.5rem] lg:text-[2.8rem] xl:text-[3rem]`}
              >
                {currentImage.title || title}
              </p>
            )}
          </div>
        </div>
        {enableBookWidget && <BookWidget />}
        {enable360 && <To360 />}
      </div>
    </section>
  );
}
