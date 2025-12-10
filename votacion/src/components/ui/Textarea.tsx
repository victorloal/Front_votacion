interface Props extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'size'> {
  size?: 'sm' | 'md' | 'lg';
}

export function Textarea({ size = 'md', placeholder,className,...props }: Props) {
  const sizeClasses = {
    sm: 'text-sm font-bold py-3 px-4',
    md: 'text-md font-bold py-3 px-4',
    lg: 'text-xl font-bold py-3 px-4',
  };

  return (
      <textarea
        className={`w-full min-w-23 rounded-md ${sizeClasses[size]} ${className}` 
        }
        placeholder = {placeholder}
        {...props}
      />
  );
}
export default Textarea;
