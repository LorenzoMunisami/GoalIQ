import type { Meta, StoryObj } from '@storybook/react';
import { SearchPanel } from './SearchPanel';

const meta: Meta<typeof SearchPanel> = {
  title: 'Molecules/SearchPanel',
  component: SearchPanel,
  parameters: {
    docs: {
      description: {
        component: 'Provides the search input and button used to look up a player by name.',
      },
    },
  },
  argTypes: {
    searchTerm: { control: 'text' },
    isSearching: { control: 'boolean' },
    error: { control: 'text' },
    onSearch: { action: 'onSearch' },
    onSearchTermChange: { action: 'onSearchTermChange' },
  },
};

export default meta;

type Story = StoryObj<typeof SearchPanel>;

export const Default: Story = {
  args: {
    searchTerm: 'Mbappé',
    isSearching: false,
    error: '',
  },
};
