import type { Meta, StoryObj } from '@storybook/react'
import { SocialLinks } from './SocialLinks'
import { SOCIAL_LINKS } from '@/app/lib/data/footer'

const meta = {
  title: 'Components/Footer/SocialLinks',
  component: SocialLinks,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    backgrounds: {
      default: 'dark',
      values: [
        { name: 'dark', value: '#1a1a1a' }
      ]
    }
  }
} satisfies Meta<typeof SocialLinks>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    links: SOCIAL_LINKS
  }
}
