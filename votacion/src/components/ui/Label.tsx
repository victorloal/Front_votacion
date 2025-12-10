interface Props extends React.LabelHTMLAttributes<HTMLLabelElement> {}

export function Label({ children, ...props }: Props) {
  return (
    <label
      className="flex rounded-md items-center gap-2 text-base sm:text-base font-medium text-gray-600 w-auto bg-white"
      {...props}
    >
      {children}
    </label>
  );
}

export default Label;
