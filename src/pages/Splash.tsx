import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { BrandMark } from '../components/ui/BrandMark';

export function Splash() {
  const navigate = useNavigate();
  const [code, setCode] = useState('');

  const today = new Date();
  const dateStamp = `${String(today.getDate()).padStart(2, '0')}.${String(today.getMonth() + 1).padStart(2, '0')}.${String(today.getFullYear()).slice(-2)}`;

  const handleEnter = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/home');
  };

  return (
    <div className="min-h-screen bg-cloud flex flex-col items-center justify-center text-graphite relative overflow-hidden">
      {/* Subtle texture */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(233,255,96,0.03)_0%,transparent_60%)]" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="z-10 flex flex-col items-center w-full max-w-sm px-6"
      >
        {/* Date stamp */}
        <div className="mb-8 self-start w-full">
          <span className="bs-date text-alloy/40 text-xs">{dateStamp}</span>
        </div>

        {/* Logo mark */}
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
          className="mb-8"
        >
          <BrandMark size="xl" variant="light" showRegistered />
        </motion.div>

        {/* Wordmark */}
        <div className="text-center mb-3 w-full">
          <h1 className="bs-headline text-5xl text-graphite">
            Bold Star<sup className="text-sm text-alloy/50 align-super font-normal">®</sup>
          </h1>
        </div>

        {/* Season code */}
        <div className="flex items-center gap-2 mb-12">
          <span className="bs-label text-alloy/40">[SZN] SS-26</span>
          <span className="text-alloy/20 font-mono">//</span>
          <span className="bs-label text-alloy/40">SG-01</span>
          <span className="text-alloy/20 font-mono">//</span>
          <span className="bs-label text-lime/60">[ ★ ]</span>
        </div>

        {/* Form */}
        <form onSubmit={handleEnter} className="w-full flex flex-col gap-5">
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="ENTER ACCESS CODE (OPTIONAL)"
            className="w-full bg-transparent border-b border-steel/20 pb-3 text-center font-mono text-xs text-graphite placeholder:text-alloy/30 focus:outline-none focus:border-lime transition-colors tracking-widest uppercase"
          />

          <button
            type="submit"
            className="w-full h-12 bg-transparent border border-steel/30 text-graphite bs-label hover:border-lime/50 hover:text-lime transition-all duration-200 active:scale-[0.98] rounded-none"
          >
            [ ENTER SYSTEM ]
          </button>
        </form>

        {/* Footer line */}
        <div className="mt-14 flex items-center gap-3 bs-label text-alloy/25">
          <span>© 2026</span>
          <span>//</span>
          <span>BOLD STAR</span>
          <span>//</span>
          <span>MX</span>
        </div>
      </motion.div>
    </div>
  );
}
