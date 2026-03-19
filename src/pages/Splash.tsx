import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Button } from '../components/ui/Button';

export function Splash() {
  const navigate = useNavigate();
  const [code, setCode] = useState('');

  const handleEnter = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/home');
  };

  return (
    <div className="min-h-screen bg-cloud flex flex-col items-center justify-center text-graphite relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(233,255,96,0.05)_0%,transparent_50%)]" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="z-10 flex flex-col items-center w-full max-w-md px-6"
      >
        <div className="mb-12 flex items-center justify-center">
          <span className="text-lime font-mono text-6xl animate-pulse">*</span>
        </div>
        
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase mb-4 text-center">
          Bold Star
        </h1>
        
        <p className="text-alloy font-mono text-sm mb-12 text-center uppercase tracking-widest">
          System Access Gate
        </p>

        <form onSubmit={handleEnter} className="w-full flex flex-col gap-6">
          <div className="relative">
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="ENTER ACCESS CODE (OPTIONAL)"
              className="w-full bg-transparent border-b border-steel/20 pb-3 text-center font-mono text-sm text-graphite placeholder:text-alloy/50 focus:outline-none focus:border-lime transition-colors"
            />
          </div>
          
          <Button type="submit" variant="primary" size="lg" className="w-full neo-dark text-lime border border-steel/10 hover:bg-steel/10">
            ENTER SYSTEM
          </Button>
        </form>
        
        <div className="mt-16 flex items-center gap-4 text-xs font-mono text-alloy/50">
          <span>v1.0.0</span>
          <span>//</span>
          <span>SECURE CONNECTION</span>
        </div>
      </motion.div>
    </div>
  );
}
