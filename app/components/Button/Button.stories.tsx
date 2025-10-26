
import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import Button from '.';

export default {
  title: 'Components/Button',
  component: Button,
  argTypes: {
    variant: {
      control: { type: 'radio', options: ['primary', 'outline'] },
    },
    as: {
      control: { type: 'radio', options: ['button', 'a'] },
    },
    children: {
      control: 'text',
    },
  },
} as Meta;

const Template: StoryFn = (args) => <Button {...args} />;

export const Primary = Template.bind({});
Primary.args = {
  variant: 'primary',
  children: 'Primary Button',
};

export const Outline = Template.bind({});
Outline.args = {
  variant: 'outline',
  children: 'Outline Button',
};

export const Anchor = Template.bind({});
Anchor.args = {
  as: 'a',
  href: '#',
  children: 'Anchor',
};
