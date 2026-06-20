import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'success';
  className?: string;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  className = '', 
  children, 
  disabled,
  ...props 
}) => {
  const baseStyles = "py-3 px-4 rounded-xl text-sm font-bold transition-all duration-200 transform active:scale-[0.98] flex items-center justify-center gap-2 border box-border outline-none";
  
  const variants = {
    primary: disabled 
      ? "bg-gray-300 border-transparent text-white cursor-not-allowed shadow-none active:scale-100" 
      : "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white border-transparent shadow-sm shadow-blue-100 cursor-pointer",
    
    success: disabled 
      ? "bg-gray-300 border-transparent text-white cursor-not-allowed shadow-none active:scale-100" 
      : "bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white border-transparent shadow-sm shadow-emerald-100 cursor-pointer",
    
    secondary: "bg-gray-100 hover:bg-gray-200 text-gray-700 border-transparent cursor-pointer",
    
    danger: "bg-red-50 hover:bg-red-100 text-red-600 border-red-100 cursor-pointer"
  };

  return (
    <button
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};