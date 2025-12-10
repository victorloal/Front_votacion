interface Props extends React.HTMLAttributes<HTMLHeadingElement> {}

export function H4({ children,className, ...props }: Props) {
  return (
    <h4
      className={`text-3xl font-semibold  text-gray-800 mb-2 ${className}`}
      {...props}
    >
      {children}
    </h4>
  );
}
export default H4;