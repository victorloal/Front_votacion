
interface Props extends React.HTMLAttributes<HTMLAnchorElement> {}
export function A({ children, ...props }: Props) {
  return (
    <a
      className="text-green-600 hover:underline"
      {...props}
    >
      {children}
    </a>
  );
}
export default A;
// This component is a simple anchor tag with default styles for links.