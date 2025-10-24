import type { Meta, StoryObj } from '@storybook/react';
import ImageAndText from './index';

const meta = {
  title: 'Components/ImageAndText',
  component: ImageAndText,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof ImageAndText>;

export default meta;
type Story = StoryObj<typeof meta>;

const SAMPLE_IMAGE = {
  src: 'https://images.unsplash.com/photo-1631049307038-da0ec9d70304?w=800&q=80',
  alt: 'Hotel Accommodation',
};

// Hotel Indigo Bali - Standard Room Images
const SAMPLE_ROOM_IMAGES = [
  {
    src: 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/6eb/a29/6726eba292c5a872639343.webp',
    alt: 'Standard Room',
  },
  {
    src: 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/6eb/99a/6726eb99a7082887572278.webp',
    alt: 'Standard Room',
  },
  {
    src: 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/6eb/9ad/6726eb9ad6017231822683.webp',
    alt: 'Standard Room',
  },
  {
    src: 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/6eb/9ad/6726eb9ad755d525694304.webp',
    alt: 'Standard Room',
  },
  {
    src: 'https://seminyak.hotelindigo.com/cms/storage/app/uploads/public/672/6eb/9b6/6726eb9b68663487641615.webp',
    alt: 'Standard Room',
  },
];

/**
 * Default layout with image on left, content on right
 */
export const Default: Story = {
  args: {
    images: [SAMPLE_IMAGE],
    content: {
      title: 'Luxury Rooms',
      description:
        'Experience unparalleled comfort in our spacious rooms, featuring modern amenities, premium bedding, and stunning views of the surrounding landscape. Each room is thoughtfully designed to provide the perfect retreat after a day of exploration.',
    },
    cta: {
      text: 'View Rooms',
      url: '#',
    },
    imagePosition: 'left',
    variant: 'default',
  },
};

/**
 * Image positioned on the right
 */
export const ImageRight: Story = {
  args: {
    image: [SAMPLE_IMAGE],
    content: {
      title: 'Fine Dining',
      description:
        'Indulge in culinary excellence at our signature restaurant, where world-class chefs craft exquisite dishes using the finest local and international ingredients. Our dining experience celebrates flavors and creativity.',
    },
    cta: {
      text: 'Explore Menu',
      url: '#',
    },
    imagePosition: 'right',
    variant: 'default',
  },
};

/**
 * With extra content (additional info before CTA)
 */
export const WithExtraContent: Story = {
  args: {
    image: SAMPLE_IMAGE,
    content: {
      title: 'Wellness Spa',
      description:
        'Rejuvenate your mind and body with our comprehensive spa services, featuring traditional therapies and modern wellness treatments. Our expert therapists are dedicated to providing a transformative experience.',
    },
    extraContent: (
      <div style={{ fontSize: '14px', color: '#666', lineHeight: '1.6' }}>
        <p>
          <strong>Available Services:</strong> Massage, Facials, Body Treatments, Yoga
        </p>
      </div>
    ),
    cta: {
      text: 'Book Spa Session',
      url: '#',
    },
    imagePosition: 'left',
    variant: 'default',
  },
};

/**
 * Inverted variant with subtle background
 */
export const InvertedVariant: Story = {
  args: {
    image: SAMPLE_IMAGE,
    content: {
      title: 'Wedding Venues',
      description:
        'Celebrate your special moments in paradise. Our elegant venue spaces, experienced coordinators, and impeccable service ensure your event is truly unforgettable. From intimate ceremonies to grand celebrations.',
    },
    cta: {
      text: 'Plan Your Event',
      url: '#',
    },
    imagePosition: 'left',
    variant: 'inverted',
  },
};

/**
 * Minimal layout with title and CTA only
 */
export const Minimal: Story = {
  args: {
    image: SAMPLE_IMAGE,
    content: {
      title: 'Gallery',
    },
    cta: {
      text: 'View All',
      url: '#',
    },
    imagePosition: 'right',
    variant: 'default',
  },
};

/**
 * Without CTA button
 */
export const NoCTA: Story = {
  args: {
    image: SAMPLE_IMAGE,
    content: {
      title: 'About Hotel Indigo',
      description:
        'Located in the heart of Bali, Hotel Indigo offers a perfect blend of modern luxury and authentic Indonesian hospitality. Our commitment to excellence and personalized service has made us a preferred destination for travelers worldwide.',
    },
    imagePosition: 'left',
    variant: 'default',
  },
};

/**
 * Long description with multiple paragraphs
 */
export const LongDescription: Story = {
  args: {
    image: SAMPLE_IMAGE,
    content: {
      title: 'Our Story',
      description: (
        <div>
          <p>
            Founded with a vision to create an exceptional hospitality experience, Hotel Indigo Bali
            has established itself as a premier destination. Our journey began with a simple belief:
            that luxury should be paired with genuine warmth and authentic connection.
          </p>
          <p>
            Over the years, we have continuously evolved to meet the expectations of our discerning
            guests, maintaining our commitment to excellence in every aspect of our service. From
            our world-class facilities to our dedicated staff, every detail is carefully crafted to
            ensure your comfort and satisfaction.
          </p>
        </div>
      ),
    },
    cta: {
      text: 'Learn More',
      url: '#',
    },
    imagePosition: 'right',
    variant: 'inverted',
  },
};

/**
 * With complex extra content
 */
export const ComplexExtraContent: Story = {
  args: {
    image: SAMPLE_IMAGE,
    content: {
      title: 'Meeting Facilities',
      description:
        'Professional meeting spaces equipped with state-of-the-art technology and amenities. Perfect for corporate events, conferences, and business gatherings.',
    },
    extraContent: (
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '16px',
          fontSize: '13px',
        }}
      >
        <div>
          <strong>Capacity:</strong> Up to 500 guests
        </div>
        <div>
          <strong>Features:</strong> A/V, WiFi, Catering
        </div>
        <div>
          <strong>Available:</strong> Year-round
        </div>
      </div>
    ),
    cta: {
      text: 'Inquire Now',
      url: '#',
    },
    imagePosition: 'left',
    variant: 'default',
  },
};

/**
 * Hotel Indigo Standard Room with real property images
 */
export const StandardRoom: Story = {
  args: {
    image: SAMPLE_ROOM_IMAGES[0],
    content: {
      title: 'Standard Room',
      description:
        'Experience comfort and elegance in our well-appointed standard rooms. Each room features modern amenities, premium bedding, and thoughtful design elements that reflect the beauty of Bali. Perfect for a relaxing getaway.',
    },
    extraContent: (
      <div style={{ fontSize: '14px', color: '#666', lineHeight: '1.6' }}>
        <p>
          <strong>Room Features:</strong> Air conditioning, En-suite bathroom, Flat-screen TV, WiFi,
          Work desk, Premium toiletries
        </p>
      </div>
    ),
    cta: {
      text: 'Book Now',
      url: '#',
    },
    imagePosition: 'left',
    variant: 'default',
  },
};
