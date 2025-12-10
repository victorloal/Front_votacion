import React from 'react';

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

   
export function Button({ children,className, ...props }: Props) {

  return (
    <button className={`
        flex flex-row
        gap-2 
        items-center 
        p-2 m-1
        rounded-md
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}