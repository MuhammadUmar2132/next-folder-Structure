import React from 'react';
import Link from 'next/link';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  href?: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'text';
  fullWidth?: boolean;
}

export function Button({ 
  children, 
  href, 
  variant = 'primary', 
  fullWidth = false,
  className = '',
  ...props 
}: ButtonProps) {
  
  const baseStyles = "inline-flex items-center justify-center font-medium transition-all duration-300 active:scale-95";
  const wStyles = fullWidth ? "w-full" : "w-auto";
  
  const variants = {
    primary: "text-white bg-blue-600 rounded-xl hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-600/30 px-4 py-3 text-sm",
    secondary: "text-white bg-gray-800 rounded-xl hover:bg-gray-700 px-4 py-3 text-sm",
    outline: "text-gray-300 bg-transparent border border-gray-700 rounded-full hover:bg-gray-800 hover:text-white px-8 py-4 text-lg",
    text: "text-blue-500 hover:text-blue-400 bg-transparent p-0",
  };

  const combinedClassName = `${baseStyles} ${wStyles} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={combinedClassName}>
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedClassName} {...props}>
      {children}
    </button>
  );
}
