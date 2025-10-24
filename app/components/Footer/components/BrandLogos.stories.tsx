import type { Meta, StoryObj } from '@storybook/react'
import { BrandLogos } from './BrandLogos'
import { BRAND_LOGOS, IHG_LOGO, IHG_REWARDS } from '@/app/lib/data/footer'

const meta = {
  title: 'Components/Footer/BrandLogos',
  component: BrandLogos,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen'
  }
} satisfies Meta<typeof BrandLogos>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    logos: BRAND_LOGOS,
    ihgLogo: IHG_LOGO,
    ihgRewardsLogo: IHG_REWARDS.black
  }
}

export const FewBrands: Story = {
  args: {
    logos: BRAND_LOGOS.slice(0, 6),
    ihgLogo: IHG_LOGO,
    ihgRewardsLogo: IHG_REWARDS.black
  }
}
