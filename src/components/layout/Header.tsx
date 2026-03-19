import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '../ui/Button';
import { useCart } from '../../context/CartContext';
import { ShoppingBag } from 'lucide-react';
import { BrandMark } from '../ui/BrandMark';

export function Header() {
  const location = useLocation();
  const { cartCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  const today = new Date();
  const dateStamp = `${String(today.getDate()).padStart(2, '0')}.${String(today.getMonth() + 1).padStart(2, '0')}.${String(today.getFullYear()).slice(-2)}`;

  const navItems = [
    { name: 'Home', path: '/home', code: 'HOME' },
    { name: 'Archive', path: '/archive', code: 'ARC' },
    { name: 'Drops', path: '/drops', code: 'DRP' },
    { name: 'Manifesto', path: '/manifesto', code: 'MNF' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-steel/50 bg-cloud/90 backdrop-blur-md">
      {/* Top system bar */}
      <div className="border-b border-steel/30 px-4 sm:px-6 lg:px-8 h-7 flex items-center justify-between">
        <span className="bs-date text-[10px] text-alloy/50">{dateStamp}</span>
        <div className="flex items-center gap-3">
          <span className="bs-label text-alloy/30">[SZN] SS-26</span>
          <span className="text-alloy/20 font-mono text-[10px]">//</span>
          <span className="bs-label text-alloy/30">SG-01</span>
          <span className="text-alloy/20 font-mono text-[10px]">//</span>
          <span className="bs-label text-lime/60">[ ★ ]</span>
        </div>
      </div>

      {/* Main nav */}
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/home" className="flex items-center gap-3 group">
          <BrandMark size="sm" variant="light" />
          <div className="flex flex-col leading-none">
            <span className="font-display font-bold tracking-tight uppercase text-base text-graphite leading-none">
              Bold Star<sup className="text-[8px] text-alloy ml-0.5 align-super">®</sup>
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={cn(
                  'flex flex-col items-center gap-0.5 transition-colors',
                  isActive ? 'text-graphite' : 'text-alloy hover:text-graphite'
                )}
              >
                <span className={cn('bs-label', isActive ? 'text-lime' : 'text-alloy/30')}>
                  [{item.code}]
                </span>
                <span className="text-[11px] font-medium tracking-wider uppercase">{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/cart"
            className="relative flex items-center gap-2 text-sm font-medium text-graphite hover:text-graphite/70 group"
          >
            <div className="neo-inset p-2 rounded-lg group-hover:bg-lime/10 transition-colors">
              <ShoppingBag className="w-4 h-4" />
            </div>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-lime text-cloud text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
          <Link
            to="/login"
            className="hidden sm:flex items-center gap-1.5 bs-label text-alloy hover:text-graphite transition-colors"
          >
            <span className="text-alloy/30">[ </span>
            ACCOUNT
            <span className="text-alloy/30"> ]</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
