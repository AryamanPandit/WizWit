import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = '',
  ...props 
}) => {
  const baseStyles = "py-4 px-6 rounded-2xl font-bold text-sm transition-all duration-200 active:scale-95 flex items-center justify-center gap-2";
  
  const variants = {
    primary: "bg-neon text-black hover:bg-neon-glow shadow-[0_0_15px_rgba(209,255,174,0.3)]",
    secondary: "bg-surfaceHighlight text-white border border-gray-800 hover:border-gray-600",
    outline: "bg-transparent border border-gray-700 text-gray-300 hover:border-gray-500",
    danger: "bg-red-900/20 border border-red-900/50 text-red-400 hover:bg-red-900/40"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};