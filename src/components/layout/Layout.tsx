import React from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from './Header';

export function Layout() {
  return (
    <div className="min-h-screen bg-cloud text-graphite font-sans selection:bg-lime selection:text-cloud relative overflow-hidden">
      {/* Technical background markers */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none opacity-[0.03] z-0">
        <div className="absolute top-10 left-10 font-mono text-xs tracking-[0.5em]">BOLD_STAR_SYSTEM_V2.4</div>
        <div className="absolute bottom-10 right-10 font-mono text-xs tracking-[0.5em] rotate-180">OPERATIVE_INTERFACE_ACTIVE</div>
        <div className="absolute top-1/2 left-4 -translate-y-1/2 font-mono text-[8px] vertical-text tracking-widest">COORD_X_049 // COORD_Y_122</div>
        <div className="absolute top-1/2 right-4 -translate-y-1/2 font-mono text-[8px] vertical-text tracking-widest rotate-180">ENCRYPTED_SESSION_STABLE</div>
      </div>

      <Header />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 md:py-12 relative z-10">
        <Outlet />
      </main>
      
      <footer className="border-t border-steel/50 py-16 mt-24 relative z-10 bg-cloud/80 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <span className="text-lime font-mono text-2xl animate-pulse">*</span>
                <span className="font-bold tracking-tighter uppercase text-xl text-graphite">Bold Star</span>
              </div>
              <p className="text-alloy text-xs font-mono uppercase tracking-widest leading-relaxed max-w-xs opacity-60">
                A digital experience hybrid between a brand hub, archive, and drops platform. 
                System-driven aesthetics for the modern operative.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-4">
                <h4 className="text-[10px] font-bold text-lime uppercase tracking-[0.3em]">NAVIGATION</h4>
                <ul className="space-y-2 text-xs font-mono text-alloy uppercase tracking-widest">
                  <li><a href="/home" className="hover:text-graphite transition-colors">Home</a></li>
                  <li><a href="/drops" className="hover:text-graphite transition-colors">Drops</a></li>
                  <li><a href="/archive" className="hover:text-graphite transition-colors">Archive</a></li>
                </ul>
              </div>
              <div className="space-y-4">
                <h4 className="text-[10px] font-bold text-lime uppercase tracking-[0.3em]">SOCIAL</h4>
                <ul className="space-y-2 text-xs font-mono text-alloy uppercase tracking-widest">
                  <li><a href="#" className="hover:text-graphite transition-colors">Instagram</a></li>
                  <li><a href="#" className="hover:text-graphite transition-colors">Twitter</a></li>
                  <li><a href="#" className="hover:text-graphite transition-colors">Discord</a></li>
                </ul>
              </div>
            </div>

            <div className="space-y-4 md:text-right">
              <h4 className="text-[10px] font-bold text-lime uppercase tracking-[0.3em]">SYSTEM_STATUS</h4>
              <div className="inline-flex items-center gap-2 neo-inset px-4 py-2 rounded-full border border-lime/10">
                <span className="w-1.5 h-1.5 bg-lime rounded-full animate-pulse" />
                <span className="text-[9px] font-bold text-lime uppercase tracking-widest">ENCRYPTED_CONNECTION_STABLE</span>
              </div>
              <div className="text-[9px] font-mono text-alloy/40 mt-4">
                © {new Date().getFullYear()} BOLD STAR SYSTEM. ALL RIGHTS RESERVED.
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
