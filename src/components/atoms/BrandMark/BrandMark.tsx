type BrandMarkProps = {
  compact?: boolean;
};

export function BrandMark({ compact = false }: BrandMarkProps) {
  return (
    <div className="flex items-center gap-3">
      <div className={`flex items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 via-cyan-500 to-emerald-500 font-semibold text-white shadow-lg shadow-sky-500/20 ${compact ? 'h-10 w-10 text-base' : 'h-12 w-12 text-lg'}`}>
        {compact ? 'G' : '⚽'}
      </div>
      {!compact ? (
        <div>
          <p className="text-base font-semibold tracking-tight text-slate-900">GoalIQ</p>
          <p className="text-sm text-slate-500">Football intelligence</p>
        </div>
      ) : null}
    </div>
  );
}
