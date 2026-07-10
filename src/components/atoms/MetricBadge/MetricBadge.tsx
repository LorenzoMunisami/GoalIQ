import { ReactNode } from 'react';

type MetricBadgeProps = {
  children: ReactNode;
  className?: string;
};

export function MetricBadge({ children, className = '' }: MetricBadgeProps) {
  return <span className={`inline-flex rounded-full px-3 py-1 text-sm font-medium ${className}`}>{children}</span>;
}
