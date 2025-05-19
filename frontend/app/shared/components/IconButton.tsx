type IconButtonProps = React.PropsWithChildren<
  React.ButtonHTMLAttributes<HTMLButtonElement>
> & {
  themeClassName?: string;
};

export default function IconButton({
  children,
  className = 'size-10 p-2',
  themeClassName = 'not-disabled:hover:bg-black/10 disabled:text-slate-400',
  ...props
}: IconButtonProps) {
  return (
    <button
      type="button"
      {...props}
      className={`rounded-full cursor-pointer flex items-center justify-center ${themeClassName} ${className}`}
    >
      {children}
    </button>
  );
}
