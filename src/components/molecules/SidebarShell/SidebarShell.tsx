import type { ReactNode } from 'react';
import { BrandMark } from '../../atoms';
import { SidebarNav } from '../SidebarNav';

type SidebarShellProps = {
  isOpen: boolean;
  onToggle: () => void;
  items: Array<{ label: string; icon: string; active?: boolean }>;
  footer?: ReactNode;
};

export function SidebarShell({ isOpen, onToggle, items, footer }: SidebarShellProps) {
  return (
    <aside
      className={`w-full rounded-[2rem] border border-slate-200 bg-slate-950 text-white shadow-2xl shadow-slate-900/10 transition-all duration-300 ${
        isOpen ? 'p-4 sm:p-5 lg:w-72 lg:p-6' : 'p-3 sm:p-4 lg:w-20 lg:p-4'
      }`}
    >
      <div className={`flex items-center ${isOpen ? 'justify-between gap-3' : 'justify-center'}`}>
        <div className={isOpen ? 'min-w-0' : 'flex items-center justify-center'}>
          <BrandMark compact />
        </div>
        <button
          type="button"
          onClick={onToggle}
          className={`inline-flex items-center justify-center rounded-full border border-white/10 bg-white/10 text-slate-100 transition hover:bg-white/20 ${
            isOpen ? 'h-10 w-10 text-lg' : 'h-9 w-9 text-base'
          }`}
          aria-label={isOpen ? 'Collapse sidebar' : 'Expand sidebar'}
        >
          ☰
        </button>
      </div>

      <div className={`mt-6 space-y-2 ${isOpen ? '' : 'mt-5'}`}>
        {isOpen ? (
          <p className="px-4 text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">Navigation</p>
        ) : null}
        <SidebarNav collapsed={!isOpen} items={items} />
      </div>

      {isOpen && footer ? (
        <div className="mt-8 rounded-[1.5rem] border border-white/10 bg-white/10 p-4">
          {footer}
        </div>
      ) : null}
    </aside>
  );
}
