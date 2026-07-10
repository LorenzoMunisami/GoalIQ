import type { Meta, StoryObj } from '@storybook/react';
import { Board } from './Board';

const meta: Meta<typeof Board> = {
  title: 'Molecules/Board',
  component: Board,
  parameters: {
    docs: {
      description: {
        component: 'The game board composed of nine square cells, handling click events and disabled state.',
      },
    },
  },
  argTypes: {
    board: { control: 'object' },
    disabled: { control: 'boolean' },
    onSquareClick: { action: 'onSquareClick' },
  },
};

export default meta;

type Story = StoryObj<typeof Board>;

export const EmptyBoard: Story = {
  args: {
    board: Array(9).fill(null),
    onSquareClick: () => {},
    disabled: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'An empty Tic Tac Toe board state ready for a new game.',
      },
    },
  },
};

export const PartiallyFilled: Story = {
  args: {
    board: ['X', null, 'O', null, 'X', null, null, null, 'O'],
    onSquareClick: () => {},
    disabled: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'A board state with some moves already played, demonstrating cell rendering and click behavior.',
      },
    },
  },
};
