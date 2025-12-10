interface Props extends React.HTMLAttributes<HTMLHeadingElement> {}

export function H3({ children,className, ...props }: Props) {
  return (
    <h3
      className={`text-4xl font-semibold  text-gray-800 mb-2 ${className}`}
      {...props}
    >
      {children}
    </h3>
  );
}
export default H3;