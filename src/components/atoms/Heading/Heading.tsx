import { ReactNode } from 'react';

type HeadingProps = {
  children: ReactNode;
};

export function Heading({ children }: HeadingProps) {
  return (
    <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
      {children}
    </h1>
  );
}
