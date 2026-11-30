import type { Meta, StoryObj } from '@storybook/react';
import ProgressCircle from './ProgressCircle';

const meta = {
  title: 'Components/ProgressCircle',
  component: ProgressCircle,
} satisfies Meta<typeof ProgressCircle>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
};

export const Labelled: Story = {
  args: { 'aria-label': 'Flashing firmware' },
};
