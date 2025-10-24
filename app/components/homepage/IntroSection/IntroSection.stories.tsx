import type { Meta, StoryObj } from '@storybook/react';
import { IntroSection } from '.';

const meta = {
  title: 'Homepage/IntroSection',
  component: IntroSection,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof IntroSection>;

export default meta;
type Story = StoryObj<typeof meta>;

// Sample image data matching the original component
const sampleImageData = {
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

export const Default: Story = {
  args: {
    locale: 'en',
    mainHeading: (
      <>
        The First 5-star
        <br />
        Hotel Indigo
        <br />
        In A Resort Location
      </>
    ),
    aboutHeading: 'About Us & Our Neighborhood',
    description:
      "Hotel Indigo Bali Seminyak Beach is situated in the heart of one of Bali's most vibrant districts, a place where centuries of tradition and culture blend seamlessly with an atmosphere of casual sophistication.",
    exploreHref: '/en/about-us',
    imageData: sampleImageData,
  },
};

export const IndonesianLocale: Story = {
  args: {
    ...Default.args,
    locale: 'id',
    exploreHref: '/id/about-us',
  },
};

export const RussianLocale: Story = {
  args: {
    ...Default.args,
    locale: 'ru',
    mainHeading: (
      <>
        The First 5-star
        <br />
        Hotel Indigo
        <br />
        In A Resort Location
      </>
    ),
    exploreHref: '/ru/about-us',
  },
};
