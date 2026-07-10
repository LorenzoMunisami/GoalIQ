import type { Meta, StoryObj } from '@storybook/react';
import { FootballStatsDashboard } from './FootballStatsDashboard';

const meta: Meta<typeof FootballStatsDashboard> = {
  title: 'Organisms/FootballStatsDashboard',
  component: FootballStatsDashboard,
  parameters: {
    docs: {
      description: {
        component: 'The full football stats dashboard composed from atoms and molecules.',
      },
    },
  },
};

export default meta;

type Story = StoryObj<typeof FootballStatsDashboard>;

export const Default: Story = {};
