import type { Meta, StoryObj } from '@storybook/react';
import DialogImageWithTipAndHelpText from './DialogImageWithTipAndHelpText';

const meta = {
  title: 'Components/DialogImageWithTipAndHelpText',
  component: DialogImageWithTipAndHelpText,
} satisfies Meta<typeof DialogImageWithTipAndHelpText>;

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

/** The component's styles are scoped under an app-side `.PanelContent` ancestor. */
export const Default: Story = {
  args: {
    src: placeholder,
    alt: 'Allow Chrome to access the controller',
    tipText: 'Allow Chrome to access your controller',
    helpText: 'You only need to do this once. Chrome will remember the device.',
    aspectRatio: 14 / 9,
  },
  render: (args) => (
    <div className="PanelContent">
      <DialogImageWithTipAndHelpText {...args} />
    </div>
  ),
};

export const WithoutHelpText: Story = {
  args: {
    src: placeholder,
    alt: 'Plug the controller in',
    tipText: 'Plug the controller into a USB port',
    aspectRatio: 14 / 9,
  },
  render: (args) => (
    <div className="PanelContent">
      <DialogImageWithTipAndHelpText {...args} />
    </div>
  ),
};
