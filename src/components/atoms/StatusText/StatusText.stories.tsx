import type { Meta, StoryObj } from '@storybook/react';
import { StatusText } from './StatusText';

const meta: Meta<typeof StatusText> = {
  title: 'Atoms/StatusText',
  component: StatusText,
  parameters: {
    docs: {
      description: {
        component: 'Displays the current game status such as next player, winner, or draw.',
      },
    },
  },
  argTypes: {
    children: { control: 'text' },
  },
};

export default meta;

type Story = StoryObj<typeof StatusText>;

export const Default: Story = {
  args: {
    children: 'Next player: X',
  },
  parameters: {
    docs: {
      description: {
        story: 'The status text used to indicate the current game state, such as active player or winner.',
      },
    },
  },
};
