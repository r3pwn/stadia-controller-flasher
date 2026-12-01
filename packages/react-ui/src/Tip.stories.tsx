import type { Meta, StoryObj } from '@storybook/react';
import Tip from './Tip';

const meta = {
  title: 'Components/Tip',
  component: Tip,
} satisfies Meta<typeof Tip>;

export default meta;

type Story = StoryObj<typeof meta>;

export const WithIcon: Story = {
  args: {
    icon: 'lightbulb',
    children:
      'The first time you turn on the controller, it should enter pairing mode — hold the “Y + Stadia” buttons for 2 seconds.',
  },
};

export const WithInfoIcon: Story = {
  args: {
    icon: 'info',
    children: 'The controller name should include “SP Blank RT Family”.',
  },
};

export const WithoutIcon: Story = {
  args: {
    children:
      'The controller name could instead include “Stadia Controller” or “USB COMPOSITE DEVICE”.',
  },
};
