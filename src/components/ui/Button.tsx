import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  symbol?: string;
};

export function Button({
  className,
  variant = 'primary',
  size = 'md',
  symbol,
  children,
  ...props
}: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 disabled:hover:brightness-100';
  
  const variants = {
    primary: 'neo-dark text-lime hover:brightness-110 border border-lime/20',
    secondary: 'neo-surface text-graphite hover:brightness-110 border border-steel/50',
    ghost: 'bg-transparent text-alloy hover:bg-steel/30 hover:text-graphite uppercase tracking-widest text-[10px] font-mono',
  };
  
  const sizes = {
    sm: 'h-8 px-4 text-[10px] uppercase tracking-widest font-bold',
    md: 'h-10 px-6 text-xs uppercase tracking-widest font-bold',
    lg: 'h-12 px-8 text-sm uppercase tracking-widest font-bold',
  };

  return (
    <button
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {symbol && <span className="mr-2 font-mono text-lime">{symbol}</span>}
      {children}
    </button>
  );
}
