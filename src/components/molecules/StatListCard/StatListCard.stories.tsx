import type { Meta, StoryObj } from '@storybook/react';
import { StatListCard } from './StatListCard';

const samplePlayers = [
  { name: 'Kylian Mbappé', team: 'France', goals: 8, assists: 2, xG: 6.7, xA: 1.6 },
  { name: 'Lionel Messi', team: 'Argentina', goals: 7, assists: 3, xG: 5.4, xA: 2.1 },
  { name: 'Julian Alvarez', team: 'Argentina', goals: 4, assists: 1, xG: 3.2, xA: 0.8 },
  { name: 'Ousmane Dembélé', team: 'France', goals: 3, assists: 0, xG: 2.9, xA: 0.6 },
];

const meta: Meta<typeof StatListCard> = {
  title: 'Molecules/StatListCard',
  component: StatListCard,
  parameters: {
    docs: {
      description: {
        component: 'Displays one ranked stat list with pagination controls for a football metric.',
      },
    },
  },
  argTypes: {
    title: { control: 'text' },
    metric: { control: 'text' },
    accent: { control: 'text' },
    pageSize: { control: 'number' },
  },
};

export default meta;

type Story = StoryObj<typeof StatListCard>;

export const Default: Story = {
  args: {
    title: 'Top scorers',
    players: samplePlayers,
    metric: 'goals',
    accent: 'bg-emerald-100 text-emerald-700',
    pageSize: 2,
  },
};
