import type { Meta, StoryObj } from '@storybook/react';
import ControllerButton from './ControllerButton';
import InstructionCard from './InstructionCard';

const meta = {
  title: 'Components/InstructionCard',
  component: InstructionCard,
} satisfies Meta<typeof InstructionCard>;

export default meta;

type Story = StoryObj<typeof meta>;

const placeholder =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="160" viewBox="0 0 240 160">' +
      '<rect width="240" height="160" rx="12" fill="#2e3033"/>' +
      '<text x="120" y="84" font-family="sans-serif" font-size="16" fill="#9aa0a6" text-anchor="middle">Diagram</text>' +
      '</svg>',
  );

/** The app-side `.InstructionCards` container provides the flex layout. */
const row = (children: React.ReactNode) => (
  <div
    className="InstructionCards"
    style={{ display: 'flex', flexDirection: 'row', alignItems: 'stretch', gap: 16 }}
  >
    {children}
  </div>
);

export const WithDiagram: Story = {
  args: {
    icon: 'bluetooth',
    diagramSrc: placeholder,
    diagramAlt: 'Controller in pairing mode',
    title: 'Put your controller in pairing mode',
    metatext: 'Hold the pairing button until the light flashes orange.',
  },
  render: (args) => row(<InstructionCard {...args} />),
};

export const WithRichTitle: Story = {
  args: {
    icon: 'usb',
    title: (
      <>
        Press and hold{' '}
        <ControllerButton variant="option" aria-label="the Menu button">
          more_horiz
        </ControllerButton>{' '}
        for 10 seconds
      </>
    ),
    titleAriaLabel: 'Press and hold the Menu button for 10 seconds',
    metatext: 'The light will flash when the controller is unlocked.',
  },
  render: (args) => row(<InstructionCard {...args} />),
};

/** `iconIsText` renders the icon slot as plain text (e.g. a step number). */
export const StepNumber: Story = {
  args: {
    icon: '1',
    iconIsText: true,
    title: 'Unplug your controller to power it off',
    metatext:
      'If it turns on again, hold the Stadia button for 4 seconds to power it off.',
  },
  render: (args) => row(<InstructionCard {...args} />),
};
