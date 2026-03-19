import React from 'react';
import { cn } from './Button';

type CardProps = React.HTMLAttributes<HTMLDivElement> & {
  symbol?: string;
  title?: string;
};

export function Card({ className, symbol, title, children, ...props }: CardProps) {
  return (
    <div className={cn('neo-surface rounded-2xl p-6 flex flex-col border border-steel/30 relative group', className)} {...props}>
      {/* Top corner node decoration */}
      <div className="absolute -top-1 -left-1 w-2 h-2 bg-lime rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-[0_0_8px_rgba(233,255,96,0.5)]" />
      
      {(title || symbol) && (
        <div className="flex items-center justify-between mb-6 border-b border-steel/50 pb-3">
          {title && (
            <div className="flex items-center gap-2">
              <span className="text-alloy font-mono text-[10px] opacity-50">{'//'}</span>
              <h3 className="text-[10px] font-bold tracking-[0.2em] uppercase text-alloy">{title}</h3>
            </div>
          )}
          {symbol && (
            <div className="flex items-center gap-1">
              <span className="font-mono text-lime text-xs font-bold">{symbol}</span>
            </div>
          )}
        </div>
      )}
      <div className="flex-1">
        {children}
      </div>
    </div>
  );
}
