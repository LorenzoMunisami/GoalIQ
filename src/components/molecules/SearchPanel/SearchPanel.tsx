import { PrimaryButton, SearchInput } from '../../atoms';

type SearchPanelProps = {
  searchTerm: string;
  onSearchTermChange: (value: string) => void;
  onSearch: () => void;
  isSearching: boolean;
  error?: string;
};

export function SearchPanel({ searchTerm, onSearchTermChange, onSearch, isSearching, error }: SearchPanelProps) {
  return (
    <div className="rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-slate-900">Player search</p>
          <p className="text-sm text-slate-500">Inspect a specific player’s contribution to the live tournament picture.</p>
        </div>
        <div className="rounded-full bg-sky-50 px-3 py-1 text-sm font-medium text-sky-700">Quick lookup</div>
      </div>
      <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:items-center">
        <SearchInput
          value={searchTerm}
          onChange={(event) => onSearchTermChange(event.target.value)}
          placeholder="Search player by name"
          onKeyDown={(event) => {
            if (event.key === 'Enter') {
              onSearch();
            }
          }}
        />
        <PrimaryButton onClick={onSearch} className="mt-0 w-auto px-6">
          {isSearching ? 'Searching...' : 'Search player'}
        </PrimaryButton>
      </div>
      {error ? <p className="mt-3 text-sm text-rose-600">{error}</p> : null}
    </div>
  );
}
