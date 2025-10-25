import type { Meta, StoryObj } from '@storybook/react';
import { Gallery } from './index';

const meta = {
  title: 'Accommodation/Gallery',
  component: Gallery,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof Gallery>;

export default meta;
type Story = StoryObj<typeof meta>;

const SAMPLE_IMAGES = [
  {
    src: 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/6eb/a29/6726eba292c5a872639343.webp',
    alt: 'Luxury accommodation room view',
  },
  {
    src: 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/6eb/99a/6726eb99a7082887572278.webp',
    alt: 'Modern bathroom amenities',
  },
  {
    src: 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/6eb/9ad/6726eb9ad6017231822683.webp',
    alt: 'Comfortable bedroom interior',
  },
  {
    src: 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/6eb/9ad/6726eb9ad755d525694304.webp',
    alt: 'Balcony with ocean view',
  },
  {
    src: 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/6eb/9b6/6726eb9b68663487641615.webp',
    alt: 'Spacious living area',
  },
];

/**
 * Default gallery with multiple images showcasing an accommodation.
 */
export const Default: Story = {
  args: {
    images: SAMPLE_IMAGES,
  },
};

/**
 * Gallery with only three images.
 */
export const ThreeImages: Story = {
  args: {
    images: SAMPLE_IMAGES.slice(0, 3),
  },
};

/**
 * Gallery with a single image (navigation arrows still appear for consistency).
 */
export const SingleImage: Story = {
  args: {
    images: [SAMPLE_IMAGES[0]],
  },
};

/**
 * Gallery with many images demonstrating infinite loop behavior.
 */
export const ManyImages: Story = {
  args: {
    images: [
      ...SAMPLE_IMAGES,
      ...SAMPLE_IMAGES.map((img, idx) => ({
        ...img,
        alt: `${img.alt} - Copy ${idx + 1}`,
      })),
    ],
  },
};

/**
 * Empty gallery (renders nothing when no images provided).
 */
export const Empty: Story = {
  args: {
    images: [],
  },
};
