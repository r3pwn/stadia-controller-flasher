import type { Meta, StoryObj } from '@storybook/react';
import ActionCard from './ActionCard';
import Button from './Button';
import ButtonStack from './ButtonStack';

const meta = {
  title: 'Components/ActionCard',
  component: ActionCard,
} satisfies Meta<typeof ActionCard>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Wrapped in the app-side `.CardsAction` flex container for realistic layout. */
const card = (children: React.ReactNode) => (
  <div
    className="CardsAction"
    style={{ display: 'flex', flexDirection: 'column', alignItems: 'stretch', gap: 16 }}
  >
    {children}
  </div>
);

export const Default: Story = {
  args: {
    title: 'Download the update',
    icon: 'download',
    metatext: 'Firmware 2.82115 (~60 MB)',
    time: '~2 minutes',
    timeAriaLabel: 'About two minutes',
    bottom: (
      <ButtonStack>
        <Button variant="secondary">Start download</Button>
      </ButtonStack>
    ),
  },
  render: (args) => card(<ActionCard {...args} />),
};

export const WithoutBottom: Story = {
  args: {
    title: 'Verify your controller',
    icon: 'check',
    metatext: 'Firmware 2.82115',
  },
  render: (args) => card(<ActionCard {...args} />),
};
