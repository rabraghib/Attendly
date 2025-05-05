import type { MouseEventHandler, ReactNode } from 'react';

const themes = {
  primary: 'bg-indigo-600 hover:bg-indigo-700',
  danger: 'bg-red-600 hover:bg-red-700',
};

type SubmitButtonProps = {
  children: ReactNode;
  loading?: boolean;
  theme?: keyof typeof themes;
  onClick?: MouseEventHandler<HTMLButtonElement>;
};

export default function SubmitButton({
  onClick,
  loading,
  children,
  theme = 'primary',
}: SubmitButtonProps) {
  return (
    <button
      type="submit"
      onClick={onClick}
      disabled={loading}
      className={`w-full text-white py-2 px-4 rounded-lg disabled:opacity-50 ${
        themes[theme]
      } ${!loading && 'cursor-pointer'}`}
    >
      {loading ? 'Loading...' : children}
    </button>
  );
}
