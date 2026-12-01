import type { Meta, StoryObj } from '@storybook/react';
import Card from './Card';

const meta = {
  title: 'Components/Card',
  component: Card,
} satisfies Meta<typeof Card>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * The base glassmorphism chrome. The variant class layers the per-card
 * deltas (padding, gap, shadow, alignment) on top.
 */
export const AsActionCard: Story = {
  args: { variant: 'ActionCard', children: 'Card content' },
};

export const AsKeyThingCard: Story = {
  args: { variant: 'KeyThingCard', children: 'Card content' },
};

export const AsInstructionCard: Story = {
  args: { variant: 'InstructionCard', children: 'Card content' },
};
