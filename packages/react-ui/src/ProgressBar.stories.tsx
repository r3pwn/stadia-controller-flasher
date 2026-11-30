import type { Meta, StoryObj } from '@storybook/react';
import ProgressBar from './ProgressBar';

const meta = {
  title: 'Components/ProgressBar',
  component: ProgressBar,
} satisfies Meta<typeof ProgressBar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Determined: Story = {
  args: { value: 65, 'aria-label': 'demo progress' },
};

export const Indeterminate: Story = {
  args: { 'aria-label': 'indeterminate progress' },
};

export const CustomRange: Story = {
  args: { min: 20, max: 80, value: 50, 'aria-label': 'custom range progress' },
};
