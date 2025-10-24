import type { Meta, StoryObj } from '@storybook/react';
import { ImageAndContent, type ImageAndContentProps } from '.';

const meta = {
  title: 'Homepage/ImageAndContent',
  component: ImageAndContent,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof ImageAndContent>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Offers variant with top-right rounded corner and optional label.
 * Displays promotional content with image on the left.
 */
export const Offers: Story = {
  args: {
    label: 'EXCLUSIVE OFFER',
    heading: 'MONOPOLY: Bali Edition',
    description:
      "The world's most famous board game, MONOPOLY, was unveiled in a grand celebration that brought together key tourism stakeholders, local entities, and enthusiastic guests eager to experience the island's first-ever official MONOPOLY board.",
    button: {
      text: 'View All',
      href: '/en/offers/monopoly-bali-edition',
    },
    image: {
      src: 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/685/a47/793/685a477936f99422181215.webp',
      alt: 'MONOPOLY: Bali Edition',
      width: 300,
      height: 150,
    },
    roundedCorner: 'top-right',
    variant: 'offers',
  },
};

/**
 * Dining variant with bottom-left rounded corner and responsive image sources.
 * Displays dining section with image on the left and multiple image formats.
 */
export const Dining: Story = {
  args: {
    heading: 'Dining',
    description:
      'Our unique food and beverage concept is inspired by the vibrant neighborhood we inhabit—a melting pot of flavors from around the world, while still strongly influenced by local culinary traditions.',
    button: {
      text: 'Explore',
      href: '/en/dining',
    },
    image: {
      src: 'https://seminyak.hotelindigo.com/_app/immutable/assets/main-dining.Bq-1WGnP.png',
      alt: 'Dining - Hotel Indigo Seminyak',
      width: 1280,
      height: 720,
      sources: [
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
    },
    roundedCorner: 'bottom-left',
    variant: 'dining',
  },
};

/**
 * Variant demonstrating different rounded corner position (bottom-left)
 * without the height constraints of the Dining variant.
 */
export const BasicBottomLeft: Story = {
  args: {
    heading: 'Section Title',
    description:
      'This is a description of the content. It can be a string or React node for more complex HTML content.',
    button: {
      text: 'Learn More',
      href: '#',
    },
    image: {
      src: 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/685/a47/793/685a477936f99422181215.webp',
      alt: 'Section Image',
      width: 300,
      height: 150,
    },
    roundedCorner: 'bottom-left',
  } satisfies ImageAndContentProps,
};

/**
 * Variant demonstrating top-right rounded corner
 * without the "Offers" styling variant.
 */
export const BasicTopRight: Story = {
  args: {
    heading: 'Another Section',
    description:
      'This example shows the component without any optional styling variants, useful for custom layouts.',
    button: {
      text: 'Discover',
      href: '#',
    },
    image: {
      src: 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/685/a47/793/685a477936f99422181215.webp',
      alt: 'Section Image',
      width: 300,
      height: 150,
    },
    roundedCorner: 'top-right',
  } satisfies ImageAndContentProps,
};
