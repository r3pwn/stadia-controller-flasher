import type { Meta, StoryObj } from '@storybook/react';
import ControllerButton from './ControllerButton';

const meta = {
  title: 'Components/ControllerButton',
  component: ControllerButton,
} satisfies Meta<typeof ControllerButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Option: Story = {
  args: { variant: 'option', 'aria-label': 'the Menu button', children: 'more_horiz' },
};

export const Assistant: Story = {
  args: {
    variant: 'assistant',
    'aria-label': 'the Google Assistant button',
    children: 'google_assistant',
  },
};

export const ButtonA: Story = {
  args: { variant: 'btna', 'aria-label': 'the A button', children: 'A' },
};

export const ButtonY: Story = {
  args: { variant: 'btny', 'aria-label': 'the Y button', children: 'Y' },
};
