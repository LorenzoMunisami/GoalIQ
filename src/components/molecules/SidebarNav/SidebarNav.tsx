type SidebarNavProps = {
  items: Array<{ label: string; icon: string; active?: boolean }>;
  collapsed?: boolean;
};

export function SidebarNav({ items, collapsed = false }: SidebarNavProps) {
  return (
    <nav className="space-y-2">
      {items.map((item) => (
        <button
          key={item.label}
          type="button"
          className={`flex w-full items-center rounded-2xl px-4 py-3 text-left text-sm font-medium transition ${
            collapsed ? 'justify-center px-3' : 'gap-3'
          } ${
            item.active
              ? 'bg-sky-600 text-white shadow-lg shadow-sky-600/20'
              : 'bg-white/70 text-slate-600 hover:bg-slate-100 hover:text-slate-900'
          }`}
        >
          <span className="text-base">{item.icon}</span>
          {!collapsed ? <span>{item.label}</span> : null}
        </button>
      ))}
    </nav>
  );
}
