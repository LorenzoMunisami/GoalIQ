import type { Meta, StoryObj } from '@storybook/react';
import { MetricBadge } from './MetricBadge';

const meta: Meta<typeof MetricBadge> = {
  title: 'Atoms/MetricBadge',
  component: MetricBadge,
  parameters: {
    docs: {
      description: {
        component: 'A compact badge used to label stat cards and highlight metrics like goals or assists.',
      },
    },
  },
  argTypes: {
    children: { control: 'text' },
    className: { control: 'text' },
  },
};

export default meta;

type Story = StoryObj<typeof MetricBadge>;

export const Default: Story = {
  args: {
    children: 'GOALS',
    className: 'bg-emerald-100 text-emerald-700',
  },
};
