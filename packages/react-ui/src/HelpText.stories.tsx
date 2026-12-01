import type { Meta, StoryObj } from '@storybook/react';
import HelpText from './HelpText';

const meta = {
  title: 'Components/HelpText',
  component: HelpText,
} satisfies Meta<typeof HelpText>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children:
      'No compatible devices found? The controller may still be locked. Go back to the Unlock step and try again.',
  },
};
