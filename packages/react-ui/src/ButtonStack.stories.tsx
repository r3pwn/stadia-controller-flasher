import type { Meta, StoryObj } from '@storybook/react';
import Button from './Button';
import ButtonStack from './ButtonStack';

const meta = {
  title: 'Components/ButtonStack',
  component: ButtonStack,
} satisfies Meta<typeof ButtonStack>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: (
      <>
        <Button variant="brand" icon="arrow_right_alt">
          Primary action
        </Button>
        <Button variant="text">Secondary action</Button>
      </>
    ),
  },
};
