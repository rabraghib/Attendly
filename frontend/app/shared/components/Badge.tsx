import type { ReactNode } from 'react';

const themes = {
  blue: 'bg-blue-100 text-blue-800',
  amber: 'bg-amber-100 text-amber-800',
};

type BadgeProps = {
  children: ReactNode;
  color?: keyof typeof themes;
  className?: string;
};

export function Badge({
  children,
  color = 'blue',
  className = '',
}: BadgeProps) {
  return (
    <span
      className={`inline-block px-2 py-1 text-xs font-medium rounded-full ${themes[color]} ${className}`}
    >
      {children}
    </span>
  );
}
