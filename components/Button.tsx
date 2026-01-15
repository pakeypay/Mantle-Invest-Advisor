import React from 'react';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  isLoading?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  isLoading = false, 
  className = '', 
  disabled,
  ...props 
}) => {
  const baseStyles = "relative inline-flex items-center justify-center px-5 py-2 rounded-md font-semibold text-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#111] disabled:opacity-60 disabled:cursor-not-allowed select-none";
  
  const variants = {
    primary: "bg-[#0078d4] hover:bg-[#106ebe] active:bg-[#005a9e] text-white shadow-md hover:shadow-lg border-transparent",
    secondary: "bg-[#2d2d2d] hover:bg-[#3d3d3d] active:bg-[#252525] text-white border border-[#444] shadow-sm",
    outline: "bg-transparent border border-white/20 text-white hover:bg-white/5 active:bg-white/10",
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && (
        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
      )}
      {children}
    </button>
  );
};

export default Button;