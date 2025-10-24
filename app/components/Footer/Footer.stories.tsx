import type { Meta, StoryObj } from '@storybook/react'
import { Footer } from '@/app/components/Footer/Footer'

const meta = {
  title: 'Components/Footer',
  component: Footer,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen'
  }
} satisfies Meta<typeof Footer>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    locale: 'en'
  }
}

export const Indonesian: Story = {
  args: {
    locale: 'id'
  }
}

export const Russian: Story = {
  args: {
    locale: 'ru'
  }
}

export const Korean: Story = {
  args: {
    locale: 'ko'
  }
}

export const Mandarin: Story = {
  args: {
    locale: 'zh'
  }
}

export const Arabic: Story = {
  args: {
    locale: 'ar'
  }
}
