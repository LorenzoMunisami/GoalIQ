import { useEffect, useState } from 'react';
import { Heading, PrimaryButton, StatusText } from '../../atoms';
import { SearchPanel, StatListCard, TopBar } from '../../molecules';
import { fetchWorldCupStats, searchPlayerStats, type PlayerStats } from '../../../services/footballStats';
import { SidebarShell } from 'src/components/molecules/SidebarShell';

type PlayerLookupCardProps = {
  player: PlayerStats;
};

function PlayerLookupCard({ player }: PlayerLookupCardProps) {
  return (
    <div className="rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-slate-800">Player lookup</p>
          <p className="mt-1 text-lg font-semibold text-slate-900">{player.name}</p>
          <p className="text-sm text-slate-500">{player.team}</p>
        </div>
        <div className="rounded-full bg-sky-50 px-3 py-1 text-sm font-medium text-sky-700">Live match profile</div>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-4">
        <div className="rounded-2xl bg-slate-50 p-3">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Goals</p>
          <p className="mt-1 text-lg font-semibold text-slate-900">{player.goals}</p>
        </div>
        <div className="rounded-2xl bg-slate-50 p-3">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Assists</p>
          <p className="mt-1 text-lg font-semibold text-slate-900">{player.assists}</p>
        </div>
        <div className="rounded-2xl bg-slate-50 p-3">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">xG</p>
          <p className="mt-1 text-lg font-semibold text-slate-900">{player.xG.toFixed(1)}</p>
        </div>
        <div className="rounded-2xl bg-slate-50 p-3">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">xA</p>
          <p className="mt-1 text-lg font-semibold text-slate-900">{player.xA.toFixed(1)}</p>
        </div>
      </div>
    </div>
  );
}

export function FootballStatsDashboard() {
  const [scorers, setScorers] = useState<PlayerStats[]>([]);
  const [assisters, setAssisters] = useState<PlayerStats[]>([]);
  const [message, setMessage] = useState('Loading latest World Cup stats...');
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [playerResult, setPlayerResult] = useState<PlayerStats | null>(null);
  const [searchError, setSearchError] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const topScorer = scorers[0];
  const topAssister = assisters[0];
  const averageScorerXg = scorers.length
    ? scorers.reduce((total, player) => total + player.xG, 0) / scorers.length
    : 0;
  const averageAssisterXa = assisters.length
    ? assisters.reduce((total, player) => total + player.xA, 0) / assisters.length
    : 0;

  const loadStats = async () => {
    setIsLoading(true);
    setMessage('Loading latest World Cup stats...');
    try {
      const data = await fetchWorldCupStats();
      setScorers(data.scorers);
      setAssisters(data.assisters);
      setMessage(data.message);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to load live stats.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = async () => {
    if (!searchTerm.trim()) {
      setSearchError('Enter a player name to search.');
      return;
    }

    setIsSearching(true);
    setSearchError('');
    setPlayerResult(null);

    try {
      const result = await searchPlayerStats(searchTerm);
      if (!result) {
        setSearchError('No matching player was found.');
      } else {
        setPlayerResult(result);
      }
    } catch (error) {
      setSearchError(error instanceof Error ? error.message : 'The player lookup failed.');
    } finally {
      setIsSearching(false);
    }
  };

  useEffect(() => {
    void loadStats();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 lg:flex-row">
        <SidebarShell
          isOpen={isSidebarOpen}
          onToggle={() => setIsSidebarOpen((open) => !open)}
          items={[
            { label: 'Overview', icon: '⚽', active: true },
            { label: 'Players', icon: '👤' },
            { label: 'Tournaments', icon: '🏆' },
            { label: 'Insights', icon: '📈' },
            { label: 'Settings', icon: '⚙' },
          ]}
          footer={
            <>
              <p className="text-sm font-semibold">Live coverage</p>
              <p className="mt-2 text-sm text-slate-300">Track every major moment with a dedicated analytics workspace.</p>
            </>
          }
        />

        <main className="flex-1 space-y-6">
          <TopBar
            title="World Cup analytics"
            subtitle="Live football intelligence for fans, analysts, and teams"
          />

          <section className="rounded-[2rem] border border-slate-200 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 p-6 text-white shadow-xl shadow-slate-200/80 sm:p-8">
            <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
              <div className="max-w-2xl">
                <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-200">
                  FIFA World Cup • Live intelligence
                </span>
                <Heading>Football stats dashboard</Heading>
                <StatusText>
                  Monitor the most influential players with a clear view of goals, assists, expected goals, and expected assists.
                </StatusText>
              </div>
              <div className="rounded-[1.5rem] border border-white/10 bg-white/10 px-4 py-4 backdrop-blur">
                <p className="text-sm font-semibold text-slate-200">Data status</p>
                <p className="mt-1 text-sm text-slate-300">{isLoading ? 'Loading...' : message}</p>
              </div>
            </div>
          </section>

          <section className="grid gap-4 xl:grid-cols-3">
            <div className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm font-semibold text-slate-900">Live feed</p>
              <p className="mt-2 text-3xl font-semibold text-slate-950">{isLoading ? '—' : scorers.length + assisters.length}</p>
              <p className="mt-1 text-sm text-slate-500">Players tracked across rankings</p>
            </div>
            <div className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm font-semibold text-slate-900">Top scorer</p>
              <p className="mt-2 text-xl font-semibold text-slate-950">{topScorer ? topScorer.name : '—'}</p>
              <p className="mt-1 text-sm text-slate-500">{topScorer ? `${topScorer.goals} goals • ${topScorer.team}` : 'Waiting on live data'}</p>
            </div>
            <div className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-sm">
              <p className="text-sm font-semibold text-slate-900">Top assister</p>
              <p className="mt-2 text-xl font-semibold text-slate-950">{topAssister ? topAssister.name : '—'}</p>
              <p className="mt-1 text-sm text-slate-500">{topAssister ? `${topAssister.assists} assists • ${topAssister.team}` : 'Waiting on live data'}</p>
            </div>
          </section>

          <section className="grid gap-6 2xl:grid-cols-[1.15fr_0.85fr]">
            <div className="space-y-6">
              <SearchPanel
                searchTerm={searchTerm}
                onSearchTermChange={setSearchTerm}
                onSearch={() => void handleSearch()}
                isSearching={isSearching}
                error={searchError}
              />

              {playerResult ? <PlayerLookupCard player={playerResult} /> : null}
            </div>

            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-900">Performance snapshot</p>
                  <p className="text-sm text-slate-500">Expected output from the current top performers</p>
                </div>
                <div className="rounded-full bg-amber-50 px-3 py-1 text-sm font-medium text-amber-700">xG • xA</div>
              </div>
              <div className="mt-5 space-y-3">
                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-sm text-slate-500">Average xG in the scorer list</p>
                  <p className="mt-1 text-2xl font-semibold text-slate-900">{averageScorerXg.toFixed(1)}</p>
                </div>
                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-sm text-slate-500">Average xA in the assister list</p>
                  <p className="mt-1 text-2xl font-semibold text-slate-900">{averageAssisterXa.toFixed(1)}</p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-4">
                  <p className="text-sm text-slate-500">Current focus</p>
                  <p className="mt-1 text-lg font-semibold text-slate-900">Player creativity and finishing efficiency</p>
                </div>
              </div>
            </div>
          </section>

          <section className="grid gap-6 xl:grid-cols-2">
            <StatListCard title="Top scorers" players={scorers} metric="goals" accent="bg-emerald-100 text-emerald-700" />
            <StatListCard title="Top assisters" players={assisters} metric="assists" accent="bg-violet-100 text-violet-700" />
          </section>

          <section className="rounded-[2rem] border border-slate-200 bg-slate-50 p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-900">Expected impact</p>
                <p className="text-sm text-slate-500">A quick look at the most influential creators in the live set</p>
              </div>
              <span className="rounded-full bg-sky-100 px-3 py-1 text-sm font-medium text-sky-700">xG • xA</span>
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {scorers.slice(0, 2).map((player) => (
                <div key={`xg-${player.name}`} className="rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-sm">
                  <p className="font-semibold text-slate-900">{player.name}</p>
                  <p className="text-sm text-slate-500">{player.team}</p>
                  <div className="mt-3 flex items-center justify-between text-sm text-slate-600">
                    <span>xG: {player.xG.toFixed(1)}</span>
                    <span>xA: {player.xA.toFixed(1)}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <div className="flex justify-end">
            <PrimaryButton onClick={() => void loadStats()} className="mt-0 bg-slate-900 hover:bg-slate-800">
              Refresh stats
            </PrimaryButton>
          </div>
        </main>
      </div>
    </div>
  );
}
