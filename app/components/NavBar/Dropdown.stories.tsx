import type { Meta, StoryObj } from '@storybook/react'
import { Dropdown } from './Dropdown'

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
} satisfies Meta<typeof Dropdown>

export default meta
type Story = StoryObj<typeof meta>

const sampleItems = [
  { label: 'Rooms', href: '/accommodation/rooms' },
  { label: 'Suites', href: '/accommodation/suites' },
  { label: 'One Bedroom Villa', href: '/accommodation/one-bedroom-villa' },
  { label: 'Two Bedroom Villa', href: '/accommodation/two-bedroom-villa' },
]

export const Default: Story = {
  args: {
    trigger: 'Accommodations',
    items: sampleItems,
    locale: 'en',
  },
}

export const DefaultOpen: Story = {
  args: {
    trigger: 'Accommodations',
    items: sampleItems,
    locale: 'en',
    defaultOpen: true,
  },
}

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
    locale: 'en',
  },
}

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
    locale: 'en',
    defaultOpen: true,
  },
}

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
      { label: 'English', href: '/en' },
      { label: 'Indonesia', href: '/id' },
      { label: 'Russia', href: '/ru' },
      { label: 'Korea', href: '/ko' },
      { label: 'Simplified Chinese', href: '/zh' },
      { label: 'Arabic', href: '/ar' },
    ],
    locale: '',
    isButton: true,
  },
}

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
      { label: 'English', href: '/en' },
      { label: 'Indonesia', href: '/id' },
      { label: 'Russia', href: '/ru' },
      { label: 'Korea', href: '/ko' },
      { label: 'Simplified Chinese', href: '/zh' },
      { label: 'Arabic', href: '/ar' },
    ],
    locale: '',
    isButton: true,
    defaultOpen: true,
  },
}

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
      { label: 'Sugarsand', href: '/dining/sugarsand' },
      { label: 'Breakfast Club Seminyak', href: '/dining/breakfast-club' },
      { label: 'Makase', href: '/dining/makase' },
      { label: 'Pottery Cafe', href: '/dining/pottery-cafe' },
      { label: 'Cave Pool Lounge', href: '/dining/cave-pool-lounge' },
      { label: 'Home Delivery', href: '/dining/home-delivery' },
      { label: 'Tree Bar', href: '/dining/tree-bar' },
      { label: 'KIOSK', href: '/dining/kiosk' },
    ],
    locale: 'en',
  },
}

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
      { label: 'Sugarsand', href: '/dining/sugarsand' },
      { label: 'Breakfast Club Seminyak', href: '/dining/breakfast-club' },
      { label: 'Makase', href: '/dining/makase' },
      { label: 'Pottery Cafe', href: '/dining/pottery-cafe' },
      { label: 'Cave Pool Lounge', href: '/dining/cave-pool-lounge' },
      { label: 'Home Delivery', href: '/dining/home-delivery' },
      { label: 'Tree Bar', href: '/dining/tree-bar' },
      { label: 'KIOSK', href: '/dining/kiosk' },
    ],
    locale: 'en',
    defaultOpen: true,
  },
}
