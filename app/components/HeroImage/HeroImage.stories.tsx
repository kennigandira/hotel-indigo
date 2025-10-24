import type { Meta, StoryObj } from '@storybook/react';
import HeroImage from './index';
import { HERO_SLIDES_SEMINYAK, HERO_VIDEO_SEMINYAK } from '@/app/lib/data/heroImages';

const meta = {
  title: 'Components/HeroImage/HeroImage',
  component: HeroImage,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof HeroImage>;

export default meta;
type Story = StoryObj<typeof meta>;

// Real Hotel Indigo Bali images from Seminyak collection
const SAMPLE_IMAGES = HERO_SLIDES_SEMINYAK;

// Real Hotel Indigo Bali intro video
const SAMPLE_VIDEO = HERO_VIDEO_SEMINYAK;

/**
 * Default hero with image slideshow
 */
export const Default: Story = {
  args: {
    images: SAMPLE_IMAGES,
    isAnimated: true,
  },
};

/**
 * Slideshow with per-slide titles and subtitles
 */
export const WithText: Story = {
  args: {
    images: SAMPLE_IMAGES,
    isAnimated: true,
  },
};

/**
 * Single static image (no slideshow)
 */
export const SingleImage: Story = {
  args: {
    images: [HERO_SLIDES_SEMINYAK[0]],
    isAnimated: false,
  },
};

/**
 * Hero with video and controls
 */
export const WithVideo: Story = {
  args: {
    images: SAMPLE_IMAGES,
    video: SAMPLE_VIDEO,
    isAnimated: true,
  },
};

/**
 * Default state - empty images array (uses default fallback image)
 */
export const DefaultFallback: Story = {
  args: {
    images: [],
    title: 'Hotel Indigo Bali',
    subtitle: 'Coming Soon',
  },
};

/**
 * Multiple images without animation
 */
export const MultiImageStatic: Story = {
  args: {
    images: SAMPLE_IMAGES,
    isAnimated: false,
  },
};

/**
 * Fallback with props when no per-slide text is available
 */
export const WithPropsText: Story = {
  args: {
    images: [
      {
        src: HERO_SLIDES_SEMINYAK[0].src,
        alt: 'Hotel with fallback text',
      },
      {
        src: HERO_SLIDES_SEMINYAK[1].src,
        alt: 'Hotel with fallback text',
      },
    ],
    title: 'Fallback Title',
    subtitle: 'Fallback Subtitle',
    isAnimated: true,
  },
};
