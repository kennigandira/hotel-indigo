import type { Meta, StoryObj } from '@storybook/react';
import { Dropdown } from './Dropdown';

const meta = {
  title: 'Components/NavBar/Dropdown',
  component: Dropdown,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  decorators: [
    (Story) => (
      <div style={{ padding: '2rem', backgroundColor: '#002d52', minHeight: '400px' }}>
        <div style={{ marginBottom: '1rem', color: '#a26928', fontSize: '0.875rem' }}>
          💡 Hover over the trigger to see the dropdown menu
        </div>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Dropdown>;

export default meta;
type Story = StoryObj<typeof meta>;

const sampleItems = [
  { label: 'Rooms', href: '/accommodation/rooms', labelKey: 'rooms' },
  { label: 'Suites', href: '/accommodation/suites', labelKey: 'suites' },
  {
    label: 'One Bedroom Villa',
    href: '/accommodation/one-bedroom-villa',
    labelKey: 'one_bedroom_villa',
  },
  {
    label: 'Two Bedroom Villa',
    href: '/accommodation/two-bedroom-villa',
    labelKey: 'two_bedroom_villa',
  },
];

export const Default: Story = {
  args: {
    trigger: 'Accommodations',
    items: sampleItems,
  },
};

export const DefaultOpen: Story = {
  args: {
    trigger: 'Accommodations',
    items: sampleItems,
    defaultOpen: true,
  },
};

export const WithIcon: Story = {
  args: {
    trigger: (
      <>
        Accommodations
        <svg
          width="12"
          height="12"
          viewBox="0 0 10 6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="m1 1 4 4 4-4" />
        </svg>
      </>
    ),
    items: sampleItems,
  },
};

export const WithIconOpen: Story = {
  args: {
    trigger: (
      <>
        Accommodations
        <svg
          width="12"
          height="12"
          viewBox="0 0 10 6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="m1 1 4 4 4-4" />
        </svg>
      </>
    ),
    items: sampleItems,
    defaultOpen: true,
  },
};

export const LanguageDropdown: Story = {
  args: {
    trigger: (
      <>
        EN
        <svg
          width="12"
          height="12"
          viewBox="0 0 10 6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="m1 1 4 4 4-4" />
        </svg>
      </>
    ),
    items: [
      { label: 'English', href: '/en', labelKey: 'english' },
      { label: 'Indonesia', href: '/id', labelKey: 'indonesia' },
      { label: 'Russia', href: '/ru', labelKey: 'russia' },
      { label: 'Korea', href: '/ko', labelKey: 'korea' },
      { label: 'Simplified Chinese', href: '/zh', labelKey: 'simplified_chinese' },
      { label: 'Arabic', href: '/ar', labelKey: 'arabic' },
    ],
    isButton: true,
  },
};

export const LanguageDropdownOpen: Story = {
  args: {
    trigger: (
      <>
        EN
        <svg
          width="12"
          height="12"
          viewBox="0 0 10 6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="m1 1 4 4 4-4" />
        </svg>
      </>
    ),
    items: [
      { label: 'English', href: '/en', labelKey: 'english' },
      { label: 'Indonesia', href: '/id', labelKey: 'indonesia' },
      { label: 'Russia', href: '/ru', labelKey: 'russia' },
      { label: 'Korea', href: '/ko', labelKey: 'korea' },
      { label: 'Simplified Chinese', href: '/zh', labelKey: 'simplified_chinese' },
      { label: 'Arabic', href: '/ar', labelKey: 'arabic' },
    ],
    isButton: true,
    defaultOpen: true,
  },
};

export const DiningDropdown: Story = {
  args: {
    trigger: (
      <>
        Dining
        <svg
          width="12"
          height="12"
          viewBox="0 0 10 6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="m1 1 4 4 4-4" />
        </svg>
      </>
    ),
    items: [
      { label: 'Sugarsand', href: '/dining/sugarsand', labelKey: 'sugarsand' },
      {
        label: 'Breakfast Club Seminyak',
        href: '/dining/breakfast-club',
        labelKey: 'breakfast_club_seminyak',
      },
      { label: 'Makase', href: '/dining/makase', labelKey: 'makase' },
      { label: 'Pottery Cafe', href: '/dining/pottery-cafe', labelKey: 'pottery_cafe' },
      {
        label: 'Cave Pool Lounge',
        href: '/dining/cave-pool-lounge',
        labelKey: 'cave_pool_lounge',
      },
      { label: 'Home Delivery', href: '/dining/home-delivery', labelKey: 'home_delivery' },
      { label: 'Tree Bar', href: '/dining/tree-bar', labelKey: 'tree_bar' },
      { label: 'KIOSK', href: '/dining/kiosk', labelKey: 'kiosk' },
    ],
  },
};

export const DiningDropdownOpen: Story = {
  args: {
    trigger: (
      <>
        Dining
        <svg
          width="12"
          height="12"
          viewBox="0 0 10 6"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="m1 1 4 4 4-4" />
        </svg>
      </>
    ),
    items: [
      { label: 'Sugarsand', href: '/dining/sugarsand', labelKey: 'sugarsand' },
      {
        label: 'Breakfast Club Seminyak',
        href: '/dining/breakfast-club',
        labelKey: 'breakfast_club_seminyak',
      },
      { label: 'Makase', href: '/dining/makase', labelKey: 'makase' },
      { label: 'Pottery Cafe', href: '/dining/pottery-cafe', labelKey: 'pottery_cafe' },
      {
        label: 'Cave Pool Lounge',
        href: '/dining/cave-pool-lounge',
        labelKey: 'cave_pool_lounge',
      },
      { label: 'Home Delivery', href: '/dining/home-delivery', labelKey: 'home_delivery' },
      { label: 'Tree Bar', href: '/dining/tree-bar', labelKey: 'tree_bar' },
      { label: 'KIOSK', href: '/dining/kiosk', labelKey: 'kiosk' },
    ],
    defaultOpen: true,
  },
};
