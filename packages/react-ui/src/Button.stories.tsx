import type { Meta, StoryObj } from '@storybook/react';
import Button from './Button';
import ButtonStack from './ButtonStack';

const meta = {
  title: 'Components/Button',
  component: Button,
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

const stack = (children: React.ReactNode) => (
  <ButtonStack style={{ width: 320 }}>{children}</ButtonStack>
);

export const Variants: Story = {
  args: {},
  render: () =>
    stack(
      <>
        <Button variant="brand" icon="arrow_right_alt">
          Brand with icon
        </Button>
        <Button variant="brand" icon="arrow_right_alt" iconSide="left">
          Icon left
        </Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="stadiasecondary">Stadia secondary</Button>
        <Button variant="stadiatext">Stadia text</Button>
        <Button variant="outlined" icon="open_in_new">
          Outlined with icon
        </Button>
        <Button variant="text">Text</Button>
        <Button variant="brand" disabled>
          Disabled
        </Button>
      </>,
    ),
};

export const InitialFocus: Story = {
  args: { initialFocus: true, children: 'Focus on mount' },
  render: (args) => stack(<Button {...args} />),
};
