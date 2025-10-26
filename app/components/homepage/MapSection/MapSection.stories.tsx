import type { Meta, StoryObj } from '@storybook/react';
import { MapSection } from '.';
import { mapSectionData } from '@/app/lib/data/misc';

const meta = {
  title: 'Homepage/MapSection',
  component: MapSection,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof MapSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    data: mapSectionData,
  },
};
