import type { Meta, StoryObj } from '@storybook/react';
import KeyThingCard from './KeyThingCard';

const meta = {
  title: 'Components/KeyThingCard',
  component: KeyThingCard,
} satisfies Meta<typeof KeyThingCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    icon: 'usb',
    heading: 'Plug in your controller',
    content: 'Use a USB-C cable connected to a computer.',
    bottom: <span style={{ color: '#7fcfff' }}>Learn more</span>,
  },
};

export const WithoutBottom: Story = {
  args: {
    icon: 'download',
    heading: 'Download the update',
    content: 'The update is about 60 MB and takes roughly two minutes.',
  },
};
