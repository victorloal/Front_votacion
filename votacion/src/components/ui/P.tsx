interface Props extends React.HTMLAttributes<HTMLParagraphElement> {}
export function P({ children, ...props }: Props) {
  return (
    <p
      className={`text-base leading-7 text-gray-700
         text-gray-600"
        }
      `}
      {...props}
    >
      {children}
    </p>
  );
}