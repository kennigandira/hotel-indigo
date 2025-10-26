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
  }
}

export const Indonesian: Story = {
  args: {
  }
}

export const Russian: Story = {
  args: {
  }
}

export const Korean: Story = {
  args: {
  }
}

export const Mandarin: Story = {
  args: {
  }
}

export const Arabic: Story = {
  args: {
  }
}
