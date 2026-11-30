import type { Meta, StoryObj } from '@storybook/react';
import FaqItem from './FaqItem';

const meta = {
  title: 'Components/FaqItem',
  component: FaqItem,
} satisfies Meta<typeof FaqItem>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    question: 'Will this work with my controller?',
    answer:
      'Yes. Any Stadia controller can be flashed so it works with other devices, not just Stadia.',
  },
};
