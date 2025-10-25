import type { Meta, StoryObj } from '@storybook/react';
import { CapacityChart } from './index';

const meta = {
  title: 'Events/Meeting/CapacityChart',
  component: CapacityChart,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof CapacityChart>;

export default meta;
type Story = StoryObj<typeof meta>;

const SAMPLE_DATA = [
  {
    sectionType: 'indoor' as const,
    venues: [
      {
        name: 'Kama Veda Ballroom',
        height: '5.1',
        length: '18.3',
        width: '8.9',
        sizeInSqm: '162.5',
      },
      {
        name: 'Kama',
        height: '5.1',
        length: '9.1',
        width: '8.9',
        sizeInSqm: '81.2',
      },
      {
        name: 'Veda',
        height: '5.1',
        length: '9.1',
        width: '8.9',
        sizeInSqm: '81.2',
      },
      {
        name: 'Naya',
        height: '2.6',
        length: '11.7',
        width: '8.2',
        sizeInSqm: '96.4',
      },
      {
        name: 'Saka',
        height: '3.5',
        length: '5.7',
        width: '5.0',
        sizeInSqm: '28.5',
      },
      {
        name: 'SugarSand Bar Lounge - 1F',
        height: '2.8',
        length: '13.9',
        width: '5.4',
        sizeInSqm: '75.1',
      },
      {
        name: 'SugarSand Ground Floor',
        height: '2.8',
        length: '-',
        width: '-',
        sizeInSqm: '-',
      },
    ],
  },
  {
    sectionType: 'outdoor' as const,
    venues: [
      {
        name: 'Tree Bar Lawn',
        height: 'Open area',
        length: '15.0',
        width: '17.0',
        sizeInSqm: '255.0',
      },
      {
        name: 'Secret Garden 1',
        height: 'Open area',
        length: '43',
        width: '9',
        sizeInSqm: '387.0',
      },
      {
        name: 'SugarSand Sunset Terrace',
        height: 'Open area',
        length: '15.6',
        width: '20.9',
        sizeInSqm: '326.0',
      },
    ],
  },
];

export const Default: Story = {
  args: {
    sections: SAMPLE_DATA,
  },
};

export const IndoorOnly: Story = {
  args: {
    sections: [SAMPLE_DATA[0]],
  },
};

export const OutdoorOnly: Story = {
  args: {
    sections: [SAMPLE_DATA[1]],
  },
};
