import { ReactNode } from 'react';

type StatusTextProps = {
  children: ReactNode;
};

export function StatusText({ children }: StatusTextProps) {
  return <p className="mt-3 text-sm text-slate-500 sm:text-base">{children}</p>;
}
