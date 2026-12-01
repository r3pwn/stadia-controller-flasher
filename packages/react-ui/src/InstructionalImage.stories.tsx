import type { Meta, StoryObj } from '@storybook/react';
import InstructionalImage from './InstructionalImage';
import Tip from './Tip';

const meta = {
  title: 'Components/InstructionalImage',
  component: InstructionalImage,
} satisfies Meta<typeof InstructionalImage>;

export default meta;

type Story = StoryObj<typeof meta>;

const placeholder =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="280" height="180" viewBox="0 0 280 180">' +
      '<rect width="280" height="180" rx="12" fill="#2e3033"/>' +
      '<text x="140" y="96" font-family="sans-serif" font-size="16" fill="#9aa0a6" text-anchor="middle">Diagram</text>' +
      '</svg>',
  );

export const Default: Story = {
  args: { src: placeholder, alt: 'Plug the controller in' },
};

export const WithAspectRatio: Story = {
  args: { src: placeholder, alt: 'Controller being plugged in', aspectRatio: 16 / 9 },
};

export const WithTip: Story = {
  args: {
    src: placeholder,
    alt: 'Allow Chrome to access the controller',
    aspectRatio: 14 / 9,
  },
  render: (args) => (
    <InstructionalImage {...args}>
      <Tip icon="info">
        The controller name should include “SP Blank RT Family”.
      </Tip>
    </InstructionalImage>
  ),
};
