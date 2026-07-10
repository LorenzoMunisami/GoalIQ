import type { Meta, StoryObj } from '@storybook/react';
import { Heading } from './Heading';

const meta: Meta<typeof Heading> = {
  title: 'Atoms/Heading',
  component: Heading,
  parameters: {
    docs: {
      description: {
        component: 'A heading component used to display the app title in the game card.',
      },
    },
  },
  argTypes: {
    children: { control: 'text' },
  },
};

export default meta;

type Story = StoryObj<typeof Heading>;

export const Default: Story = {
  args: {
    children: 'Tic Tac Toe',
  },
  parameters: {
    docs: {
      description: {
        story: 'A simple heading example used for the app title. This story demonstrates the heading typography and spacing.',
      },
    },
  },
};
