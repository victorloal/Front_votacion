interface Props extends React.HTMLAttributes<HTMLHeadingElement> {}

export function H2({ children,className, ...props }: Props) {
  return (
    <h2
      className={`text-5xl font-bold  ${className}`}
      {...props}
    >
      {children}
    </h2>
  );
}
export default H2;