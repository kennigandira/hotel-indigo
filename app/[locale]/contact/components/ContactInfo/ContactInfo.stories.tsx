import type { Meta, StoryObj } from '@storybook/react';
import { ContactInfo, type ContactInfoProps } from '.';
import { contactInfo } from '@/app/lib/data/misc';

const meta = {
  title: 'Components/Contact/ContactInfo',
  component: ContactInfo,
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
  },
} satisfies Meta<typeof ContactInfo>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default contact information display using data from misc.ts.
 * Shows general inquiry, mailing address, and department contacts.
 */
export const Default: Story = {
  args: {} satisfies ContactInfoProps,
};

/**
 * Contact info with custom data override.
 * Demonstrates how to provide custom contact information.
 */
export const CustomData: Story = {
  args: {
    data: {
      ...contactInfo,
      email: 'custom@hotelindigo.com',
      phone: '+1-234-567-8900',
      address: '123 Custom Street, Bali, Indonesia',
    },
  } satisfies ContactInfoProps,
};

/**
 * Contact info with minimal departments.
 * Shows how the component adapts with fewer department entries.
 */
export const MinimalDepartments: Story = {
  args: {
    data: {
      ...contactInfo,
      departments: [
        {
          name: 'Reservations',
          contact: 'Reservations Team',
          email: 'reservations@hotelindigo.com',
        },
      ],
    },
  } satisfies ContactInfoProps,
};
