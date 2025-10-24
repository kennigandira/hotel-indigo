import type { Meta, StoryObj } from '@storybook/react';
import { ReviewSection } from '.';

const meta = {
  title: 'Homepage/ReviewSection',
  component: ReviewSection,
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <div style={{ background: '#ffffff', padding: '2rem 0' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof ReviewSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
