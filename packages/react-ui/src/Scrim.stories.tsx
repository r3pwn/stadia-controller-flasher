import type { Meta, StoryObj } from '@storybook/react';
import Scrim from './Scrim';

const meta = {
  title: 'Components/Scrim',
  component: Scrim,
} satisfies Meta<typeof Scrim>;

export default meta;

type Story = StoryObj<typeof meta>;

/** A fixed, full-viewport dark backdrop, as used behind dialogs. */
export const Default: Story = {
  args: {},
};
