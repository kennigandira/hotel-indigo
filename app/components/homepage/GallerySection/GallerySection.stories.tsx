import type { Meta, StoryObj } from '@storybook/react';
import { GallerySection } from '.';

const meta = {
  title: 'Homepage/GallerySection',
  component: GallerySection,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof GallerySection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
