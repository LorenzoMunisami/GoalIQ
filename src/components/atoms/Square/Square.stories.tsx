import type { Meta, StoryObj } from '@storybook/react';
import { Square } from './Square';

const meta: Meta<typeof Square> = {
  title: 'Atoms/Square',
  component: Square,
  parameters: {
    docs: {
      description: {
        component: 'A square cell used in the Tic Tac Toe board. It supports values, disabled state, and click handling.',
      },
    },
  },
  argTypes: {
    value: { control: 'text' },
    disabled: { control: 'boolean' },
    label: { control: 'text' },
    onClick: { action: 'clicked' },
  },
};

export default meta;

type Story = StoryObj<typeof Square>;

export const Empty: Story = {
  args: {
    value: null,
    label: 'Square 1',
  },
  parameters: {
    docs: {
      description: {
        story: 'An empty square cell in the Tic Tac Toe board, ready for the next player move.',
      },
    },
  },
};

export const XValue: Story = {
  args: {
    value: 'X',
    label: 'Square 1',
  },
  parameters: {
    docs: {
      description: {
        story: 'A square cell with an X value to show a played move in the board.',
      },
    },
  },
};

export const Disabled: Story = {
  args: {
    value: 'O',
    label: 'Square 1',
    disabled: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'A disabled square cell, typically used when the board is locked after a game ends or a move is already made.',
      },
    },
  },
};
