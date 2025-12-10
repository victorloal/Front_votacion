import React, { forwardRef } from 'react';

interface Props extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  size?: 'sm' | 'md' | 'lg';
}

export const Input = forwardRef<HTMLInputElement, Props>(
  ({ size = 'md', className = '', children, placeholder, type, ...props }, ref) => {
    
    const sizeClasses = {
      sm: 'text-sm py-2 px-3',
      md: 'text-base py-3 px-4',
      lg: 'text-lg py-4 px-5',
    };

    return (
      <div className={`flex flex-col w-full`}>
        <input
          ref={ref}
          type={type}
          placeholder={placeholder}
          className={`
          w-full h-auto rounded-2xl rounded-base ${className} ${sizeClasses[size]} `}
          {...props}/>
        {children && (
          <div className="mt-2">
            {children}
          </div>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;
