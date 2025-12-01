import React, { InputHTMLAttributes } from 'react';

interface RetroInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const RetroInput: React.FC<RetroInputProps> = ({ label, error, className = '', ...props }) => {
  return (
    <div className={`flex flex-col gap-1 w-full ${className}`}>
      {label && <label className="text-[#33ff33] text-sm uppercase tracking-wider">{label}</label>}
      <div className="relative group">
         <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#33ff33] pointer-events-none">{'>'}</span>
        <input
          className="w-full bg-[#050505] border-2 border-[#33ff33] text-[#33ff33] py-2 pl-8 pr-4 focus:outline-none focus:bg-[#0a0a0a] placeholder-green-900 font-inherit"
          {...props}
        />
      </div>
      {error && <span className="text-red-500 text-xs mt-1">* {error}</span>}
    </div>
  );
};