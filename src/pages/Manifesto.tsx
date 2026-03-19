import React from 'react';
import { motion } from 'motion/react';
import { Card } from '../components/ui/Card';
import { BrandMark } from '../components/ui/BrandMark';

export function Manifesto() {
  const today = new Date();
  const dateStamp = `${String(today.getDate()).padStart(2, '0')}.${String(today.getMonth() + 1).padStart(2, '0')}.${String(today.getFullYear()).slice(-2)}`;

  const principles = [
    {
      num: '01',
      title: 'Function Dictates Form',
      body: 'We build tools for the modern operative. Every detail, every seam, every line of code serves a purpose. Aesthetics are the natural result of uncompromising utility.',
    },
    {
      num: '02',
      title: 'The System is the Product',
      body: 'Bold Star is not a collection of isolated items. It is a cohesive system. Each piece is designed to integrate, adapt, and perform within the larger framework.',
    },
    {
      num: '03',
      title: 'Mute the Noise',
      body: 'In an era of constant distraction, we choose silence. Our designs are stripped of the unnecessary. We communicate through structure, signal, and precision.',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-3xl mx-auto space-y-16"
    >
      {/* Header */}
      <div className="space-y-6">
        <span className="bs-date text-alloy/30 text-xs block">{dateStamp}</span>
        <div className="flex items-start gap-6">
          <BrandMark size="lg" variant="light" showRegistered />
          <div>
            <h1 className="bs-headline text-6xl md:text-7xl text-graphite leading-none">
              Manifesto
            </h1>
            <div className="flex items-center gap-2 mt-3">
              <span className="bs-label text-alloy/30">[SZN] SS-26</span>
              <span className="text-alloy/20 font-mono text-xs">//</span>
              <span className="bs-label text-alloy/30">v1.0</span>
              <span className="text-alloy/20 font-mono text-xs">//</span>
              <span className="bs-label text-alloy/30">SYSTEM PRINCIPLES</span>
            </div>
          </div>
        </div>
      </div>

      {/* Principles */}
      <Card className="neo-dark text-graphite border-none p-8 md:p-12 space-y-10">
        {principles.map((p, i) => (
          <React.Fragment key={p.num}>
            <div className="space-y-4">
              <h2 className="bs-headline text-2xl text-graphite flex items-baseline gap-4">
                <span className="font-mono text-lime text-sm">{p.num}.</span>
                {p.title}
              </h2>
              <p className="text-alloy leading-relaxed text-sm font-mono">{p.body}</p>
            </div>
            {i < principles.length - 1 && <div className="w-full h-px bg-steel/20" />}
          </React.Fragment>
        ))}
      </Card>

      {/* Visual grammar + materials */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="space-y-5">
          <div className="flex items-center justify-between border-b border-steel/30 pb-3">
            <span className="bs-label text-alloy/30">// VISUAL GRAMMAR</span>
            <span className="bs-label text-alloy/20">[V]</span>
          </div>
          <ul className="space-y-4">
            {[
              { sym: '[ ]', label: 'Framing and containment', color: 'text-graphite' },
              { sym: '[★]', label: 'Origin, focus, identity', color: 'text-lime' },
              { sym: '//', label: 'Flow and progression', color: 'text-graphite' },
              { sym: '•', label: 'Node and state', color: 'text-graphite' },
              { sym: '<_>', label: 'System and code', color: 'text-graphite' },
            ].map((g) => (
              <li key={g.sym} className="flex items-center gap-4">
                <span className={`font-mono font-bold text-sm w-10 shrink-0 ${g.color}`}>{g.sym}</span>
                <span className="bs-label text-alloy/50">{g.label}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="space-y-5">
          <div className="flex items-center justify-between border-b border-steel/30 pb-3">
            <span className="bs-label text-alloy/30">// MATERIALS</span>
            <span className="bs-label text-alloy/20">[M]</span>
          </div>
          <ul className="space-y-4">
            {[
              { hex: '#0B0F14', display: '#0B0F14', name: 'Graphite Black', class: 'bg-graphite' },
              { hex: '#ECEFF3', display: '#ECEFF3', name: 'Cloud Surface', class: 'bg-[#ECEFF3]', border: true },
              { hex: '#DCE1E7', display: '#DCE1E7', name: 'Steel Mist', class: 'bg-steel' },
              { hex: '#8A939E', display: '#8A939E', name: 'Alloy Gray', class: 'bg-alloy' },
              { hex: '#E9FF60', display: '#E9FF60', name: 'Signal Lime', class: 'bg-lime' },
            ].map((m) => (
              <li key={m.name} className="flex items-center gap-4">
                <div
                  className={`w-5 h-5 rounded-sm shrink-0 ${m.class} ${m.border ? 'border border-steel/50' : ''}`}
                />
                <div>
                  <span className="bs-label text-alloy/60">{m.name}</span>
                  <span className="bs-label text-alloy/30 ml-3 font-mono">{m.display}</span>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-steel/30 pt-6">
        <div className="flex items-center gap-3 bs-label text-alloy/20">
          <span>© 2026</span>
          <span>//</span>
          <span>BOLD STAR</span>
          <span>//</span>
          <span>MX</span>
        </div>
        <BrandMark size="xs" variant="light" showRegistered />
      </div>
    </motion.div>
  );
}
