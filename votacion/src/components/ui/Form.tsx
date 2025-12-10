

interface Props extends React.FormHTMLAttributes<HTMLFormElement> {
  children?: React.ReactNode;
}

export function Form({ children, ...props }: Props){
  return (
    <form className="space-y-4 w-full h-full" {...props}>
      {children}
    </form>
  );
}
