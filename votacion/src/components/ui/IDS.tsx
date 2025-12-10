interface Props extends React.HTMLAttributes<HTMLHeadingElement> {}

export function IDS({ children, ...props }: Props) {
  return (
    <h1
      className="text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-t from-yellow-600 via-amber-200 to-yellow-600 sm:text-4xl "
      {...props}
    >
      {children}
    </h1>
  );
}