import type { Meta, StoryObj } from '@storybook/react';
import Icon from './Icon';

const meta = {
  title: 'Components/Icon',
  component: Icon,
} satisfies Meta<typeof Icon>;

export default meta;

type Story = StoryObj<typeof meta>;

/** The glyph font is applied intrinsically, so ligatures render here. */
export const Default: Story = {
  args: { ligature: 'usb' },
};

export const Bluetooth: Story = {
  args: { ligature: 'bluetooth' },
};

export const WithCardIconClasses: Story = {
  args: { ligature: 'download', className: 'CardIcon' },
};
