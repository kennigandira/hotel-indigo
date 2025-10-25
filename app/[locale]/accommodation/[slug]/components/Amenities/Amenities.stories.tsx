import type { Meta, StoryObj } from '@storybook/react';
import Amenities from './index';

const meta = {
  title: 'Accommodation/Amenities',
  component: Amenities,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullwidth',
  },
} satisfies Meta<typeof Amenities>;

export default meta;
type Story = StoryObj<typeof meta>;

const STANDARD_ROOM_AMENITIES = [
  {
    id: 'features',
    title: 'Features',
    items: [
      { id: 'f1', name: 'Private balcony with daybed', icon: 'balcony' },
      {
        id: 'f2',
        name: 'Separate boudoir for makeup and walk-in closet',
        icon: 'closet',
      },
      { id: 'f3', name: "Daily amenities for your little one(s)", icon: 'child' },
      { id: 'f4', name: 'Original Punch & Munch minibar', icon: 'minibar' },
    ],
  },
  {
    id: 'bath',
    title: 'Bath',
    items: [
      { id: 'b1', name: 'Spa-inspired bathroom', icon: 'spa' },
      { id: 'b2', name: 'Separate toilet and rain shower area', icon: 'shower' },
    ],
  },
  {
    id: 'tech',
    title: 'Tech',
    items: [
      { id: 't1', name: 'Espresso machine', icon: 'coffee' },
      { id: 't2', name: 'Manual juicer', icon: 'juicer' },
      {
        id: 't3',
        name: 'Interactive 43" HD IPTV that can conveniently connect to any of your devices',
        icon: 'tv',
      },
      {
        id: 't4',
        name: 'Free WiFi access throughout the resort',
        icon: 'wifi',
      },
    ],
  },
];

const STANDARD_ROOM_POLICY =
  'The maximum capacity for Standard room is two (2) adults with one (1) kid below 12 years old using an existing bed or with an extra bed. A maximum of three (3) adults may be accommodated with an additional extra bed. Standard room may accommodate only one (1) extra bed or one (1) baby cot. Baby cots are complimentary for kids below two (2) years old. The extra bed is chargeable.';

export const Default: Story = {
  args: {
    maxOccupancyPolicy: STANDARD_ROOM_POLICY,
    amenities: STANDARD_ROOM_AMENITIES,
  },
};

export const WithoutPolicy: Story = {
  args: {
    amenities: STANDARD_ROOM_AMENITIES,
  },
};

export const SingleCategory: Story = {
  args: {
    amenities: [
      {
        id: 'features',
        title: 'Features',
        items: [
          { id: 'f1', name: 'Private balcony with daybed', icon: 'balcony' },
          {
            id: 'f2',
            name: 'Separate boudoir for makeup and walk-in closet',
            icon: 'closet',
          },
          {
            id: 'f3',
            name: "Daily amenities for your little one(s)",
            icon: 'child',
          },
        ],
      },
    ],
  },
};

export const TwoCategories: Story = {
  args: {
    maxOccupancyPolicy:
      'Maximum of two (2) adults. Extra bed available at additional cost.',
    amenities: [
      {
        id: 'features',
        title: 'Room Features',
        items: [
          { id: 'f1', name: 'King-size bed', icon: 'balcony' },
          { id: 'f2', name: 'Private balcony', icon: 'balcony' },
          { id: 'f3', name: 'Work desk', icon: 'closet' },
        ],
      },
      {
        id: 'tech',
        title: 'Technology',
        items: [
          { id: 't1', name: '55" Smart TV', icon: 'tv' },
          { id: 't2', name: 'High-speed WiFi', icon: 'wifi' },
        ],
      },
    ],
  },
};

export const ManyAmenities: Story = {
  args: {
    maxOccupancyPolicy:
      'Accommodates up to 4 adults or 2 adults with 2 children below 12 years old.',
    amenities: [
      {
        id: 'features',
        title: 'Suite Features',
        items: [
          { id: 'f1', name: 'Spacious living area', icon: 'balcony' },
          { id: 'f2', name: 'Private balcony with ocean view', icon: 'balcony' },
          { id: 'f3', name: 'Walk-in closet', icon: 'closet' },
          { id: 'f4', name: 'Premium minibar', icon: 'minibar' },
          { id: 'f5', name: 'Children welcome pack', icon: 'child' },
          { id: 'f6', name: 'In-room safe', icon: 'balcony' },
          { id: 'f7', name: 'Complimentary bottled water', icon: 'minibar' },
        ],
      },
      {
        id: 'bath',
        title: 'Bathroom',
        items: [
          { id: 'b1', name: 'Marble bathroom', icon: 'spa' },
          { id: 'b2', name: 'Separate bathtub and rain shower', icon: 'shower' },
          { id: 'b3', name: 'Premium bath amenities', icon: 'spa' },
          { id: 'b4', name: 'Bathrobes and slippers', icon: 'spa' },
        ],
      },
      {
        id: 'tech',
        title: 'Technology & Entertainment',
        items: [
          { id: 't1', name: 'Nespresso machine', icon: 'coffee' },
          { id: 't2', name: 'Premium juicer', icon: 'juicer' },
          { id: 't3', name: '55" 4K Smart TV', icon: 'tv' },
          { id: 't4', name: 'Complimentary high-speed WiFi', icon: 'wifi' },
          { id: 't5', name: 'Bluetooth speaker', icon: 'tv' },
          { id: 't6', name: 'International power outlets', icon: 'wifi' },
        ],
      },
    ],
  },
};
