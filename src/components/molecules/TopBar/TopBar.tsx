type TopBarProps = {
  title: string;
  subtitle: string;
};

export function TopBar({ title, subtitle }: TopBarProps) {
  return (
    <header className="flex items-center justify-between gap-4 rounded-[1.75rem] border border-slate-200 bg-white/90 px-5 py-4 shadow-sm backdrop-blur">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 via-cyan-500 to-emerald-500 text-lg font-semibold text-white shadow-lg shadow-sky-500/20">
          ⚽
        </div>
        <div>
          <p className="text-sm font-semibold text-sky-600">GoalIQ</p>
          <h2 className="text-xl font-semibold text-slate-900">{title}</h2>
          <p className="text-sm text-slate-500">{subtitle}</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button type="button" className="rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100">
          ⚙ Settings
        </button>
        <button type="button" className="rounded-full bg-slate-900 px-3 py-2 text-sm font-medium text-white transition hover:bg-slate-800">
          + New view
        </button>
      </div>
    </header>
  );
}
