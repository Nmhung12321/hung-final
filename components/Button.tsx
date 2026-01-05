
import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  children, 
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center rounded-xl font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-slate-900 text-white hover:bg-brand-accent shadow-md hover:shadow-brand-accent/20 focus:ring-brand-accent",
    secondary: "bg-brand-accent text-white hover:bg-blue-700 shadow-md focus:ring-brand-accent",
    outline: "bg-white border border-slate-200 text-slate-700 hover:border-brand-accent hover:text-brand-accent hover:bg-blue-50 focus:ring-slate-300",
    danger: "bg-red-50 text-red-600 border border-red-100 hover:bg-red-600 hover:text-white focus:ring-red-500",
  };

  const sizes = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  return (
    // Fix: Wrap props in curly braces to correctly spread attributes onto the button element
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`} 
      {...props}
    >
      {children}
    </button>
  );
};