type SquareProps = {
  value: string | null;
  onClick: () => void;
  disabled?: boolean;
  label: string;
};

export function Square({ value, onClick, disabled, label }: SquareProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      disabled={disabled}
      className="aspect-square rounded-3xl border border-slate-200 bg-slate-100 text-4xl font-bold text-slate-900 transition hover:border-sky-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:bg-slate-200"
    >
      {value}
    </button>
  );
}
