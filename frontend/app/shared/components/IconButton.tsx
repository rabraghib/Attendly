type IconButtonProps = React.PropsWithChildren<
  React.ButtonHTMLAttributes<HTMLButtonElement>
>;

export default function IconButton({
  children,
  className = 'size-10 p-2',
  ...props
}: IconButtonProps) {
  return (
    <button
      type="button"
      {...props}
      className={`rounded-full not-disabled:hover:bg-black/10 cursor-pointer flex items-center justify-center disabled:text-slate-400 ${className}`}
    >
      {children}
    </button>
  );
}
