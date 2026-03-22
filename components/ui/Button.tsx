"use client";

import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'success' | 'danger' | 'outline';
}

export function Button({ children, variant = 'primary', className = '', ...props }: ButtonProps) {
  const baseStyle = "font-bold py-3.5 rounded-xl transition-all shadow-sm flex items-center justify-center gap-2 w-full";
  
  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800 disabled:opacity-50",
    success: "bg-emerald-500 text-slate-900 hover:bg-emerald-400 active:bg-emerald-600 disabled:opacity-50",
    danger: "bg-red-500 text-white hover:bg-red-600 active:bg-red-700",
    outline: "border-2 border-slate-200 text-slate-600 hover:bg-slate-50"
  };
  
  return (
    <button 
      className={`${baseStyle} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
