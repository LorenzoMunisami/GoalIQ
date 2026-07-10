import type { Meta, StoryObj } from '@storybook/react';
import App from './App';

const meta: Meta<typeof App> = {
  title: 'App',
  component: App,
  parameters: {
    docs: {
      description: {
        component: 'The full Tic Tac Toe app, composed from atomic UI components and styled with Tailwind CSS.',
      },
    },
  },
  argTypes: {
    // App has no custom props; this ensures Storybook still shows docs metadata cleanly.
  },
};

export default meta;

type Story = StoryObj<typeof App>;

export const Default: Story = {
  args: {},
  parameters: {
    docs: {
      description: {
        story: 'Default app rendering with the game board, status text, and reset button. Use Storybook to preview the full page component structure.',
      },
    },
  },
};
