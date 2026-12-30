import type { ButtonHTMLAttributes } from 'react';

export function Button({
  children,
  variant = 'primary',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'outline' | 'ghost' }) {
  const base = 'inline-flex items-center justify-center rounded-sm px-4 py-2 text-sm font-semibold uppercase tracking-wider min-h-[44px] transition-colors';
  const styles = {
    primary: 'bg-[#09AA9E] text-black hover:bg-[#0B7269]',
    outline: 'border border-[#292929] bg-[#050505] text-[#F5F5F5] hover:border-[#09AA9E] hover:text-[#09AA9E]',
    ghost: 'text-[#F5F5F5] hover:bg-[#161616]',
  }[variant];
  return (
    <button className={`${base} ${styles}`} {...props}>
      {children}
    </button>
  );
}