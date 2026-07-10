import type { Meta, StoryObj } from '@storybook/react';
import { GameCard } from './GameCard';

const meta: Meta<typeof GameCard> = {
  title: 'Organisms/GameCard',
  component: GameCard,
  parameters: {
    docs: {
      description: {
        component: 'Displays the game card containing the board, status text, and reset button. It composes atoms and molecules into a single playable section.',
      },
    },
  },
  argTypes: {
    title: { control: 'text' },
    status: { control: 'text' },
    board: { control: 'object' },
    isInteractionDisabled: { control: 'boolean' },
    onSquareClick: { action: 'onSquareClick' },
    onReset: { action: 'onReset' },
  },
};

export default meta;

type Story = StoryObj<typeof GameCard>;

export const Default: Story = {
  args: {
    title: 'Tic Tac Toe',
    status: 'Next player: X',
    board: Array(9).fill(null),
    onSquareClick: () => {},
    onReset: () => {},
    isInteractionDisabled: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'The default game card state with an empty board and active player status.',
      },
    },
  },
};

export const WithWinner: Story = {
  args: {
    title: 'Tic Tac Toe',
    status: 'Winner: X',
    board: ['X', 'X', 'X', 'O', 'O', null, null, null, null],
    onSquareClick: () => {},
    onReset: () => {},
    isInteractionDisabled: true,
  },
  parameters: {
    docs: {
      description: {
        story: 'A finished game state showing the winner text and locked board.',
      },
    },
  },
};
