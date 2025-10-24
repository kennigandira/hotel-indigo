import type { Meta, StoryObj } from '@storybook/react';
import { FooterNav } from './FooterNav';
import { IHG_LINKS, LEGAL_LINKS, IHG_REWARDS } from '@/app/lib/data/footer';

const meta = {
  title: 'Components/Footer/FooterNav',
  component: FooterNav,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    backgrounds: {
      default: 'dark',
      values: [{ name: 'dark', value: '#1a1a1a' }],
    },
  },
} satisfies Meta<typeof FooterNav>;

export default meta;
type Story = StoryObj<typeof meta>;

export const IHGLinks: Story = {
  args: {
    links: IHG_LINKS,
    rewardsImage: IHG_REWARDS.one,
  },
};

export const LegalLinks: Story = {
  args: {
    links: LEGAL_LINKS,
    rewardsImage: IHG_REWARDS.business,
  },
};

export const WithoutRewardsImage: Story = {
  args: {
    links: IHG_LINKS,
  },
};
