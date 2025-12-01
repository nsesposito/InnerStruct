import React from 'react';

interface RetroButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'danger' | 'ghost';
  label: string;
}

export const RetroButton: React.FC<RetroButtonProps> = ({ 
  variant = 'primary', 
  label, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "uppercase font-bold tracking-widest px-4 py-2 border-2 transition-all duration-100 active:translate-y-1 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-900";
  
  const variants = {
    primary: "border-[#33ff33] text-[#33ff33] hover:bg-[#33ff33] hover:text-black",
    danger: "border-red-500 text-red-500 hover:bg-red-500 hover:text-black",
    ghost: "border-transparent text-[#33ff33] hover:bg-[#003300]"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      [{label}]
    </button>
  );
};