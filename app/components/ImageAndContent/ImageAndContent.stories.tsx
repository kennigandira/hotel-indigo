import type { Meta, StoryObj } from '@storybook/react';
import { ImageAndContent, type ImageAndContentProps } from '.';

const meta = {
  title: 'Components/ImageAndContent',
  component: ImageAndContent,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof ImageAndContent>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Offers variant with top-right rounded corner, label, and image on the left.
 * Demonstrates custom content with Tailwind CSS classes.
 */
export const Offers: Story = {
  args: {
    images: [
      {
        src: 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/685/a47/793/685a477936f99422181215.webp',
        alt: 'MONOPOLY: Bali Edition',
      },
    ],
    imagePosition: 'left',
    roundedCorner: 'top-right',
    imageWidth: 300,
    imageHeight: 150,
    children: (
      <>
        <span className="block uppercase text-center lg:text-left text-sm mb-2">
          EXCLUSIVE OFFER
        </span>
        <h2 className="text-[1.2rem] md:text-[1.7rem] xl:text-[2.2rem] uppercase leading-[130%] text-center lg:text-left mt-0 mb-0">
          MONOPOLY: Bali Edition
        </h2>
        <div className="mt-[1.25rem] text-[0.9rem] lg:text-[0.8rem] text-center lg:text-left">
          The world's most famous board game, MONOPOLY, was unveiled in a grand celebration that
          brought together key tourism stakeholders, local entities, and enthusiastic guests eager
          to experience the island's first-ever official MONOPOLY board.
        </div>
        <div className="flex justify-center lg:block mt-[0.9375rem]">
          <a
            href="/en/offers/monopoly-bali-edition"
            className="bg-primary text-white text-[0.6rem] sm:text-[0.7rem] px-[1.5625rem] py-[0.625rem] rounded-full uppercase inline-block mt-[1.25rem] hover:bg-secondary hover:shadow-[0px_0px_52px_18px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300"
          >
            View All
          </a>
        </div>
      </>
    ),
  } satisfies ImageAndContentProps,
};

/**
 * Dining variant with bottom-left rounded corner and responsive image sources.
 * Demonstrates image on the left with optimized image sources (avif, webp).
 */
export const Dining: Story = {
  args: {
    images: [
      {
        src: 'https://seminyak.hotelindigo.com/_app/immutable/assets/main-dining.Bq-1WGnP.png',
        alt: 'Dining - Hotel Indigo Seminyak',
      },
    ],
    imagePosition: 'left',
    roundedCorner: 'bottom-left',
    imageWidth: 1280,
    imageHeight: 720,
    imageSources: [
      {
        type: 'avif',
        sizes: '(min-width:1920px) 1280px, (min-width:1080px) 640px, (min-width:768px) 400px',
        srcset:
          'https://seminyak.hotelindigo.com/_app/immutable/assets/main-dining.BAnSYLR_.avif 1280w, https://seminyak.hotelindigo.com/_app/immutable/assets/main-dining.DdOHfGPv.avif 640w, https://seminyak.hotelindigo.com/_app/immutable/assets/main-dining.B4CWxJfz.avif 400w',
      },
      {
        type: 'webp',
        sizes: '(min-width:1920px) 1280px, (min-width:1080px) 640px, (min-width:768px) 400px',
        srcset:
          'https://seminyak.hotelindigo.com/_app/immutable/assets/main-dining.M_5EUiWo.webp 1280w, https://seminyak.hotelindigo.com/_app/immutable/assets/main-dining.0juboGru.webp 640w, https://seminyak.hotelindigo.com/_app/immutable/assets/main-dining.Cyh-f_Iw.webp 400w',
      },
    ],
    children: (
      <>
        <h2 className="text-[1.2rem] md:text-[1.7rem] xl:text-[2.2rem] uppercase leading-[130%] text-center lg:text-left mt-0 mb-0">
          Dining
        </h2>
        <div className="mt-[1.25rem] text-[0.9rem] lg:text-[0.8rem] text-center lg:text-left">
          Our unique food and beverage concept is inspired by the vibrant neighborhood we
          inhabit—a melting pot of flavors from around the world, while still strongly influenced
          by local culinary traditions.
        </div>
        <div className="flex justify-center lg:block mt-[0.9375rem]">
          <a
            href="/en/dining"
            className="bg-primary text-white text-[0.6rem] sm:text-[0.7rem] px-[1.5625rem] py-[0.625rem] rounded-full uppercase inline-block mt-[1.25rem] hover:bg-secondary hover:shadow-[0px_0px_52px_18px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300"
          >
            Explore
          </a>
        </div>
      </>
    ),
  } satisfies ImageAndContentProps,
};

/**
 * Image on the right variant.
 * Demonstrates how to position the image on the right side of content.
 */
export const ImageRight: Story = {
  args: {
    images: [
      {
        src: 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/685/a47/793/685a477936f99422181215.webp',
        alt: 'Wellness & Spa',
      },
    ],
    imagePosition: 'right',
    roundedCorner: 'top-right',
    imageWidth: 1280,
    imageHeight: 720,
    children: (
      <>
        <h2 className="text-[1.2rem] md:text-[1.7rem] xl:text-[2.2rem] uppercase leading-[130%] text-center lg:text-left mt-0 mb-0">
          Wellness & Spa
        </h2>
        <div className="mt-[1.25rem] text-[0.9rem] lg:text-[0.8rem] text-center lg:text-left">
          Experience tranquility and rejuvenation at our world-class spa facilities, designed to
          provide the ultimate relaxation experience.
        </div>
        <div className="flex justify-center lg:block mt-[0.9375rem]">
          <a
            href="/en/wellness"
            className="bg-primary text-white text-[0.6rem] sm:text-[0.7rem] px-[1.5625rem] py-[0.625rem] rounded-full uppercase inline-block mt-[1.25rem] hover:bg-secondary hover:shadow-[0px_0px_52px_18px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300"
          >
            Discover
          </a>
        </div>
      </>
    ),
  } satisfies ImageAndContentProps,
};

/**
 * Carousel variant with multiple images.
 * Demonstrates Swiper carousel with navigation controls and gallery button.
 */
export const WithCarousel: Story = {
  args: {
    images: [
      {
        src: 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/685/a47/793/685a477936f99422181215.webp',
        alt: 'Spa Treatment Room',
        caption: 'Luxurious spa treatment room with ocean views',
      },
      {
        src: 'https://seminyak.hotelindigo.com/_app/immutable/assets/main-dining.Bq-1WGnP.png',
        alt: 'Relaxation Area',
        caption: 'Tranquil relaxation area with tropical garden',
      },
      {
        src: 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/685/a47/793/685a477936f99422181215.webp',
        alt: 'Pool Deck',
        caption: 'Infinity pool overlooking the beach',
      },
    ],
    imagePosition: 'left',
    roundedCorner: 'top-right',
    imageWidth: 1280,
    imageHeight: 720,
    galleryTitle: 'wellness-gallery',
    children: (
      <>
        <h2 className="text-[1.2rem] md:text-[1.7rem] xl:text-[2.2rem] uppercase leading-[130%] text-center lg:text-left mt-0 mb-0">
          Gallery Experience
        </h2>
        <div className="mt-[1.25rem] text-[0.9rem] lg:text-[0.8rem] text-center lg:text-left">
          Browse through our stunning collection of spaces. Click the gallery icon to view images
          in fullscreen, or use the navigation arrows to explore.
        </div>
        <div className="flex justify-center lg:block mt-[0.9375rem]">
          <a
            href="/en/gallery"
            className="bg-primary text-white text-[0.6rem] sm:text-[0.7rem] px-[1.5625rem] py-[0.625rem] rounded-full uppercase inline-block mt-[1.25rem] hover:bg-secondary hover:shadow-[0px_0px_52px_18px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300"
          >
            View Gallery
          </a>
        </div>
      </>
    ),
  } satisfies ImageAndContentProps,
};

/**
 * Minimal example showing the flexibility of the component.
 * You can put any React content inside the children prop.
 */
export const MinimalExample: Story = {
  args: {
    images: [
      {
        src: 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/685/a47/793/685a477936f99422181215.webp',
        alt: 'Example Image',
      },
    ],
    imagePosition: 'left',
    roundedCorner: 'bottom-left',
    imageWidth: 300,
    imageHeight: 150,
    children: (
      <div className="p-4">
        <h3 className="text-2xl font-bold mb-4">Custom Content</h3>
        <p className="mb-4">You have complete control over the content structure.</p>
        <button className="px-4 py-2 bg-blue-500 text-white rounded">Custom Button</button>
      </div>
    ),
  } satisfies ImageAndContentProps,
};
