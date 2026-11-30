import type { Meta, StoryObj } from '@storybook/react';
import IconButton from './IconButton';

const meta = {
  title: 'Components/IconButton',
  component: IconButton,
} satisfies Meta<typeof IconButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Close: Story = {
  args: { icon: 'close', 'aria-label': 'Close' },
};

export const Refresh: Story = {
  args: { icon: 'refresh', 'aria-label': 'Retry' },
};

export const Disabled: Story = {
  args: { icon: 'refresh', 'aria-label': 'Retry', disabled: true },
};
