import type { Meta, StoryObj } from '@storybook/react'
import { AwardsCarousel } from './AwardsCarousel'
import { AWARDS } from '@/app/lib/data/footer'

const meta = {
  title: 'Components/Footer/AwardsCarousel',
  component: AwardsCarousel,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen'
  }
} satisfies Meta<typeof AwardsCarousel>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    awards: AWARDS
  }
}

export const FewAwards: Story = {
  args: {
    awards: AWARDS.slice(0, 3)
  }
}
