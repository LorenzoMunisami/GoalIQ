import { useEffect, useState } from 'react';
import { MetricBadge } from '../../atoms';
import type { PlayerStats } from '../../../services/footballStats';

type StatListCardProps = {
  title: string;
  players: PlayerStats[];
  metric: 'goals' | 'assists' | 'xG' | 'xA';
  accent: string;
  pageSize?: number;
};

const DEFAULT_PAGE_SIZE = 2;

export function StatListCard({ title, players, metric, accent, pageSize = DEFAULT_PAGE_SIZE }: StatListCardProps) {
  const [page, setPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil(players.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const startIndex = (safePage - 1) * pageSize;
  const visiblePlayers = players.slice(startIndex, startIndex + pageSize);

  const getMetricValue = (player: PlayerStats) => {
    if (metric === 'goals') return player.goals;
    if (metric === 'assists') return player.assists;
    if (metric === 'xG') return player.xG;
    return player.xA;
  };

  useEffect(() => {
    setPage(1);
  }, [players]);

  return (
    <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">{title}</h2>
          <p className="text-sm text-slate-500">Sorted by live performance output</p>
        </div>
        <MetricBadge className={accent}>{metric.toUpperCase()}</MetricBadge>
      </div>
      <div className="space-y-3">
        {visiblePlayers.map((player, index) => (
          <div key={`${title}-${player.name}`} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
            <div>
              <p className="font-semibold text-slate-900">{startIndex + index + 1}. {player.name}</p>
              <p className="text-sm text-slate-500">{player.team}</p>
            </div>
            <div className="text-right">
              <p className="text-lg font-semibold text-slate-900">{getMetricValue(player)}</p>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{metric}</p>
            </div>
          </div>
        ))}
      </div>
      {totalPages > 1 && (
        <div className="mt-4 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setPage((current) => Math.max(1, current - 1))}
            className="rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
            disabled={safePage === 1}
          >
            Previous
          </button>
          <span className="text-sm text-slate-500">Page {safePage} of {totalPages}</span>
          <button
            type="button"
            onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
            className="rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
            disabled={safePage === totalPages}
          >
            Next
          </button>
        </div>
      )}
    </section>
  );
}
