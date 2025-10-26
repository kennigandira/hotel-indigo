import type { Meta, StoryObj } from '@storybook/react';
import { Icon, ICON_NAMES, type IconName } from './index';

const meta = {
  title: 'Components/Icon',
  component: Icon,
  tags: ['autodocs'],
  argTypes: {
    name: {
      control: 'select',
      options: ICON_NAMES,
      description: 'The icon to display',
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'xl'],
      description: 'Size of the icon',
    },
    color: {
      control: 'select',
      options: ['primary', 'secondary', 'white', 'current'],
      description: 'Color of the icon',
    },
    className: {
      control: 'text',
      description: 'Additional CSS classes',
    },
    'aria-label': {
      control: 'text',
      description: 'Accessibility label for the icon',
    },
  },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    name: 'star',
    size: 'md',
    color: 'current',
  },
};

export const Sizes: Story = {
  args: {
    name: 'star',
  },
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
      <div style={{ textAlign: 'center' }}>
        <Icon name="star" size="sm" />
        <p style={{ marginTop: '0.5rem', fontSize: '0.875rem' }}>Small</p>
      </div>
      <div style={{ textAlign: 'center' }}>
        <Icon name="star" size="md" />
        <p style={{ marginTop: '0.5rem', fontSize: '0.875rem' }}>Medium</p>
      </div>
      <div style={{ textAlign: 'center' }}>
        <Icon name="star" size="lg" />
        <p style={{ marginTop: '0.5rem', fontSize: '0.875rem' }}>Large</p>
      </div>
      <div style={{ textAlign: 'center' }}>
        <Icon name="star" size="xl" />
        <p style={{ marginTop: '0.5rem', fontSize: '0.875rem' }}>Extra Large</p>
      </div>
    </div>
  ),
};

export const Colors: Story = {
  args: {
    name: 'star',
  },
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
      <div style={{ textAlign: 'center' }}>
        <Icon name="star" size="lg" color="primary" />
        <p style={{ marginTop: '0.5rem', fontSize: '0.875rem', color: 'var(--color-primary)' }}>
          Primary
        </p>
      </div>
      <div style={{ textAlign: 'center' }}>
        <Icon name="star" size="lg" color="secondary" />
        <p style={{ marginTop: '0.5rem', fontSize: '0.875rem', color: 'var(--color-secondary)' }}>
          Secondary
        </p>
      </div>
      <div style={{ textAlign: 'center', background: 'var(--color-primary)', padding: '1rem', borderRadius: '0.5rem' }}>
        <Icon name="star" size="lg" color="white" />
        <p style={{ marginTop: '0.5rem', fontSize: '0.875rem', color: 'white' }}>
          White
        </p>
      </div>
      <div style={{ textAlign: 'center', color: '#22c55e' }}>
        <Icon name="star" size="lg" color="current" />
        <p style={{ marginTop: '0.5rem', fontSize: '0.875rem' }}>
          Current Color
        </p>
      </div>
    </div>
  ),
};

export const AllIcons: Story = {
  args: {
    name: 'star',
  },
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '2rem' }}>
      {ICON_NAMES.map((iconName: IconName) => (
        <div key={iconName} style={{ textAlign: 'center' }}>
          <Icon name={iconName} size="lg" color="primary" />
          <p style={{ marginTop: '0.5rem', fontSize: '0.875rem', wordBreak: 'break-word' }}>
            {iconName}
          </p>
        </div>
      ))}
    </div>
  ),
};

export const NavigationIcons: Story = {
  args: {
    name: 'menu',
  },
  render: () => (
    <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
      {(['chevron-down', 'chevron-up', 'chevron-left', 'chevron-right', 'menu', 'close', 'search'] as const).map(
        (iconName) => (
          <div key={iconName} style={{ textAlign: 'center' }}>
            <Icon name={iconName} size="lg" color="primary" />
            <p style={{ marginTop: '0.5rem', fontSize: '0.875rem' }}>{iconName}</p>
          </div>
        )
      )}
    </div>
  ),
};

export const SocialMediaIcons: Story = {
  args: {
    name: 'facebook',
  },
  render: () => (
    <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
      {(['facebook', 'instagram', 'twitter', 'youtube', 'tiktok', 'linkedin', 'tripadvisor'] as const).map(
        (iconName) => (
          <div key={iconName} style={{ textAlign: 'center' }}>
            <Icon name={iconName} size="lg" color="primary" />
            <p style={{ marginTop: '0.5rem', fontSize: '0.875rem' }}>{iconName}</p>
          </div>
        )
      )}
    </div>
  ),
};

export const ContactIcons: Story = {
  args: {
    name: 'phone',
  },
  render: () => (
    <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
      {(['phone', 'email', 'location'] as const).map((iconName) => (
        <div key={iconName} style={{ textAlign: 'center' }}>
          <Icon name={iconName} size="lg" color="primary" />
          <p style={{ marginTop: '0.5rem', fontSize: '0.875rem' }}>{iconName}</p>
        </div>
      ))}
    </div>
  ),
};

export const ActionIcons: Story = {
  args: {
    name: 'check',
  },
  render: () => (
    <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
      {(['check', 'star', 'arrow-right', 'arrow-left'] as const).map((iconName) => (
        <div key={iconName} style={{ textAlign: 'center' }}>
          <Icon name={iconName} size="lg" color="primary" />
          <p style={{ marginTop: '0.5rem', fontSize: '0.875rem' }}>{iconName}</p>
        </div>
      ))}
    </div>
  ),
};

export const WithAccessibility: Story = {
  args: {
    name: 'search',
    size: 'lg',
    color: 'primary',
    'aria-label': 'Search icon',
  },
};
