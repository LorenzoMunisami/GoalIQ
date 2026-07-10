import type { Meta, StoryObj } from '@storybook/react';
import { PrimaryButton } from './PrimaryButton';

const meta: Meta<typeof PrimaryButton> = {
  title: 'Atoms/PrimaryButton',
  component: PrimaryButton,
  parameters: {
    docs: {
      description: {
        component: 'A primary action button styled for the app interface.',
      },
    },
  },
  argTypes: {
    children: { control: 'text' },
    onClick: { action: 'onClick' },
  },
};

export default meta;

type Story = StoryObj<typeof PrimaryButton>;

export const Default: Story = {
  args: {
    children: 'Reset game',
  },
  parameters: {
    docs: {
      description: {
        story: 'The primary button as used in the game card. It highlights the main action and includes hover styling.',
      },
    },
  },
};
