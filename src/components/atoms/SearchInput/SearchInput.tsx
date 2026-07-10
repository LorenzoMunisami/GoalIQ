import { InputHTMLAttributes } from 'react';

type SearchInputProps = InputHTMLAttributes<HTMLInputElement> & {
  className?: string;
};

export function SearchInput({ className = '', ...props }: SearchInputProps) {
  return (
    <input
      type="text"
      className={`w-full rounded-full border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none ring-0 transition focus:border-sky-500 ${className}`}
      {...props}
    />
  );
}
