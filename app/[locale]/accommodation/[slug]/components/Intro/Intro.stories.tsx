import type { Meta, StoryObj } from '@storybook/react'
import { AccommodationIntro } from './index'

const meta = {
  title: 'Accommodation/AccommodationIntro',
  component: AccommodationIntro,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullwidth',
  },
} satisfies Meta<typeof AccommodationIntro>

export default meta
type Story = StoryObj<typeof meta>

export const StandardRoom: Story = {
  args: {
    name: 'Standard Room',
    sizeInSqm: 50,
    sizeInSqft: 538,
    bedConfiguration: '2 SINGLE OR 1 KING BED',
    viewType: 'SURROUNDING NEIGHBORHOOD VIEW',
    description:
      'The unique Seminyak comfort, complete with a balcony and daybed, is tucked at the side of the resort building. This room is the perfect choice for a quiet hideaway in the heart of Seminyak, providing ample daylight from the private balcony with a daybed. It is eclectically designed, featuring a spa-inspired ensuite bathroom.',
  },
}

export const SuiteGardenView: Story = {
  args: {
    name: 'One King Bed Suite Garden View',
    sizeInSqm: 69,
    sizeInSqft: 742,
    bedConfiguration: '1 KING BED',
    viewType: 'GARDEN VIEW',
    description:
      'Inspired by Bali traditional cloth, PERADA, our One King Bed Suite Garden View features extra living space, spa-inspired bathroom with bathtub, and extra large private balcony with daybed overlooking lush tropical gardens.',
  },
}

export const OneBedroomVilla: Story = {
  args: {
    name: 'One Bedroom Villa',
    sizeInSqm: 300,
    sizeInSqft: 3230,
    bedConfiguration: '1 KING BED',
    viewType: 'GARDEN VIEW WITH PRIVATE POOL',
    description:
      'Delight in the genuine comfort of our luxury Seminyak villas with a private pool, personalized 24-hour butler service, verdant gardens, and artful modern design infused with a Balinese touch. Your private sanctuary awaits.',
  },
}

export const TwoBedroomVilla: Story = {
  args: {
    name: 'Two Bedroom Villa',
    sizeInSqm: 600,
    sizeInSqft: 6460,
    bedConfiguration: '2 KING BEDS',
    viewType: 'GARDEN VIEW WITH PRIVATE POOL',
    description:
      "Our Two Bedroom Villa offers the ultimate in space, privacy, and luxury. With two separate bedrooms, two bathrooms, a large private pool, dedicated butler service, and expansive indoor-outdoor living areas, it's perfect for families or groups seeking an exclusive Bali retreat.",
  },
}
