import type { Meta, StoryObj } from '@storybook/react'
import PageTitle from './index'

const meta = {
  title: 'Components/PageTitle',
  component: PageTitle,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof PageTitle>

export default meta
type Story = StoryObj<typeof meta>

/**
 * Default PageTitle with title and subtitle
 */
export const Default: Story = {
  args: {
    title: 'Wellness',
    subtitle: 'Hotel Indigo Bali Seminyak Beach offers an array of world-class facilities to ensure an unforgettable experience in the heart of Seminyak. From wellness and recreation to culinary indulgence, every detail is designed to create a seamless blend of luxury, comfort, and Balinese charm.',
    variant: 'default',
    size: 'default',
  },
}

/**
 * Title only, no subtitle
 */
export const TitleOnly: Story = {
  args: {
    title: 'Dining & Venues',
    variant: 'default',
    size: 'default',
  },
}

/**
 * Subtitle only, no title
 */
export const SubtitleOnly: Story = {
  args: {
    subtitle: 'Explore our wellness facilities',
    variant: 'default',
    size: 'default',
  },
}

/**
 * Compact size for secondary pages
 */
export const Compact: Story = {
  args: {
    title: 'About Us',
    subtitle: 'Learn our story',
    variant: 'default',
    size: 'compact',
  },
}

/**
 * Large size for hero-like sections
 */
export const Large: Story = {
  args: {
    title: 'Weddings & Events',
    subtitle: 'Celebrate special moments in paradise',
    variant: 'default',
    size: 'large',
  },
}

/**
 * Dark variant with large size
 */
export const DarkLarge: Story = {
  args: {
    title: 'Awards & Recognition',
    subtitle: 'Honored by the industry',
    variant: 'dark',
    size: 'large',
  },
}

/**
 * Very long titles to test responsive behavior
 */
export const LongTitle: Story = {
  args: {
    title: 'Discover Our Exclusive Accommodation Collections',
    subtitle: 'From intimate rooms to luxurious villas with stunning ocean views',
    variant: 'default',
    size: 'default',
  },
}

/**
 * With image on the right side (like dining page)
 */
export const WithImage: Story = {
  args: {
    title: 'Dining',
    subtitle: 'Our unique food and beverage concept is inspired by our vibrant neighborhood, which has become a melting pot of all flavors of the world but still holds a strong influence from local culinary traditions.',
    image: '/images/dining.png',
    imageAlt: 'Dining at Hotel Indigo',
    imageWidth: 240,
    imageHeight: 240,
  },
}

/**
 * Left aligned text without image
 */
export const LeftAligned: Story = {
  args: {
    title: 'Wellness',
    subtitle: 'Discover our world-class wellness facilities designed for your ultimate relaxation and rejuvenation.',
    alignment: 'left',
  },
}
