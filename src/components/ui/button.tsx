import type { ButtonHTMLAttributes } from 'react';

export function Button({
  children,
  variant = 'primary',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'outline' | 'ghost' }) {
  const base = 'inline-flex items-center justify-center rounded px-4 py-2 text-sm font-medium min-h-[44px] transition-colors';
  const styles = {
    primary: 'bg-[#39FF14] text-black hover:opacity-90',
    outline: 'border border-white/40 text-white hover:bg-white/10',
    ghost: 'text-white hover:bg-white/10',
  }[variant];
  return (
    <button className={`${base} ${styles}`} {...props}>
      {children}
    </button>
  );
}