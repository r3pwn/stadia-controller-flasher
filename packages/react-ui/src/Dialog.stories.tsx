import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import Dialog from './Dialog';
import Scrim from './Scrim';

const meta = {
  title: 'Components/Dialog',
  component: Dialog,
} satisfies Meta<typeof Dialog>;

export default meta;

type Story = StoryObj<typeof meta>;

/**
 * The Dialog itself is a plain div; the app wraps it in a fixed, centered
 * overlay that supplies the backdrop. Stories replicate that wrapper.
 */
function Overlay({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Scrim />
      <div
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 3,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {children}
      </div>
    </>
  );
}

export const Default: Story = {
  args: {
    icon: 'info',
    title: 'Getting started with Bluetooth',
    description:
      'This will switch your controller to Bluetooth mode so you can keep using it with other devices.',
    primaryButton: { label: 'Continue', onClick: () => {} },
    secondaryButton: { label: 'Cancel', onClick: () => {} },
  },
  render: (args) => (
    <Overlay>
      <Dialog {...args} />
    </Overlay>
  ),
};

function CheckboxDialog() {
  const [checked, setChecked] = useState(false);

  return (
    <Dialog
      icon="info"
      title="Getting started with Bluetooth"
      description="This will switch your controller to Bluetooth mode so you can keep using it with other devices."
      checkbox={{
        label: 'I understand my controller will no longer work with Stadia',
        checked,
        onChange: (e) => setChecked(e.target.checked),
      }}
      primaryButton={{ label: 'Continue', onClick: () => {}, disabled: !checked }}
      secondaryButton={{ label: 'Cancel', onClick: () => {} }}
    />
  );
}

export const WithCheckbox: Story = {
  args: {
    icon: 'info',
    title: 'Getting started with Bluetooth',
  },
  render: () => (
    <Overlay>
      <CheckboxDialog />
    </Overlay>
  ),
};

export const LargeError: Story = {
  args: {
    icon: 'error',
    iconSize: 'low',
    size: 'large',
    title: 'Something went wrong',
    description:
      'We could not verify your controller. Make sure it is connected and try again.',
    primaryButton: { label: 'Retry', onClick: () => {} },
  },
  render: (args) => (
    <Overlay>
      <Dialog {...args} />
    </Overlay>
  ),
};
