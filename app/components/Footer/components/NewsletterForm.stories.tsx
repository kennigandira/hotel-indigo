import type { Meta, StoryObj } from '@storybook/react'
import { NewsletterForm } from './NewsletterForm'
import { RECAPTCHA_SITE_KEY } from '@/app/lib/data/footer'

const meta = {
  title: 'Components/Footer/NewsletterForm',
  component: NewsletterForm,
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
} satisfies Meta<typeof NewsletterForm>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    recaptchaSiteKey: RECAPTCHA_SITE_KEY
  }
}
