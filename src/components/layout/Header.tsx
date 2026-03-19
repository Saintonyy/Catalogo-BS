import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../ui/Button';
import { useCart } from '../../context/CartContext';
import { ShoppingBag } from 'lucide-react';

export function Header() {
  const location = useLocation();
  const { cartCount } = useCart();

  const navItems = [
    { name: 'Home', path: '/home', symbol: '[H]' },
    { name: 'Archive', path: '/archive', symbol: '[A]' },
    { name: 'Drops', path: '/drops', symbol: '[D]' },
    { name: 'Manifesto', path: '/manifesto', symbol: '[M]' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-steel/50 bg-cloud/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <Link to="/home" className="flex items-center gap-2 group">
            <span className="text-lime font-mono text-xl group-hover:animate-pulse">*</span>
            <span className="font-bold tracking-tighter uppercase text-lg text-graphite">Bold Star</span>
          </Link>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-graphite flex items-center gap-1.5",
                  isActive ? "text-graphite" : "text-alloy"
                )}
              >
                <span className={cn("font-mono text-xs", isActive ? "text-lime" : "opacity-0 group-hover:opacity-50")}>
                  {item.symbol}
                </span>
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-4">
          <Link to="/cart" className="text-sm font-medium text-graphite hover:text-graphite/70 flex items-center gap-2 group relative">
            <div className="neo-inset p-1.5 rounded-lg group-hover:bg-lime/10 transition-colors">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <span className="hidden sm:inline">Cart</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-lime text-graphite text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-in zoom-in">
                {cartCount}
              </span>
            )}
          </Link>
          <Link to="/login" className="hidden sm:flex text-sm font-medium text-graphite hover:text-graphite/70 items-center gap-1">
            <span className="font-mono text-xs text-alloy">{'//'}</span>
            Account
          </Link>
        </div>
      </div>
    </header>
  );
}
