import type { Meta, StoryObj } from '@storybook/react';
import CardIcon from './CardIcon';

const meta = {
  title: 'Components/CardIcon',
  component: CardIcon,
} satisfies Meta<typeof CardIcon>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { children: 'usb' },
};

export const Symbol: Story = {
  args: { children: 'bluetooth', symbol: true },
};
