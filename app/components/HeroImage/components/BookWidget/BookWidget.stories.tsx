import type { Meta, StoryObj } from '@storybook/react';
import { BookWidget } from '@/app/components/HeroImage/components/BookWidget';

const meta = {
  title: 'Components/HeroImage/BookWidget',
  component: BookWidget,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
  argTypes: {
    minDate: {
      control: { type: 'date' },
      description: 'Minimum date allowed for check-in',
    },
    defaultGuests: {
      control: { type: 'number', min: 1, max: 10 },
      description: 'Default number of guests',
    },
    defaultRooms: {
      control: { type: 'number', min: 1, max: 5 },
      description: 'Default number of rooms',
    },
    maxGuests: {
      control: { type: 'number', min: 1, max: 20 },
      description: 'Maximum guests allowed',
    },
    maxRooms: {
      control: { type: 'number', min: 1, max: 10 },
      description: 'Maximum rooms allowed',
    },
    destination: {
      control: { type: 'text' },
      description: 'Hotel destination for booking',
    },
    hotelCode: {
      control: { type: 'text' },
      description: 'IHG hotel code',
    },
  },
} satisfies Meta<typeof BookWidget>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default BookWidget with standard settings and today's date as minimum
 */
export const Default: Story = {
  args: {
    minDate: new Date(),
    defaultGuests: 1,
    defaultRooms: 1,
    maxGuests: 10,
    maxRooms: 5,
    destination: 'Jl. Camplung Tanduk No. 10, Bali, ID',
    hotelCode: 'DPSIN',
  },
};

/**
 * BookWidget with multiple guests and rooms pre-selected
 */
export const MultipleGuestsAndRooms: Story = {
  args: {
    ...Default.args,
    defaultGuests: 4,
    defaultRooms: 2,
  },
};

/**
 * BookWidget with custom hotel information
 */
export const CustomHotel: Story = {
  args: {
    ...Default.args,
    destination: 'Hotel Indigo Bali',
    hotelCode: 'CUSTOM',
  },
};

/**
 * BookWidget with future date as minimum check-in
 */
export const FutureMinDate: Story = {
  args: {
    ...Default.args,
    minDate: new Date(new Date().setDate(new Date().getDate() + 7)), // 7 days from now
  },
};

/**
 * BookWidget with callback handler to demonstrate custom booking logic
 */
export const WithCustomCallback: Story = {
  args: {
    ...Default.args,
    onBook: (params) => {
      console.log('Booking requested with params:', params);
      alert(
        `Booking requested: Check-in: ${params.checkInDate.toDateString()}, Check-out: ${params.checkOutDate.toDateString()}, Guests: ${params.guests}, Rooms: ${params.rooms}`
      );
    },
  },
};
