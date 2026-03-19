import React from 'react';
import { motion } from 'motion/react';
import { Card } from '../components/ui/Card';

export function Manifesto() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-3xl mx-auto space-y-16"
    >
      <div className="text-center space-y-6">
        <span className="text-lime font-mono text-4xl animate-pulse">*</span>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase mb-4">
          Manifesto
        </h1>
        <p className="text-alloy font-mono text-sm tracking-widest uppercase">
          System Principles // v1.0
        </p>
      </div>

      <Card className="neo-dark text-graphite border-none p-8 md:p-12 space-y-8">
        <div className="space-y-4">
          <h2 className="text-2xl font-bold uppercase tracking-tight flex items-center gap-4">
            <span className="font-mono text-lime">01.</span>
            Function Dictates Form
          </h2>
          <p className="text-alloy leading-relaxed">
            We build tools for the modern operative. Every detail, every seam, every line of code serves a purpose. Aesthetics are the natural result of uncompromising utility.
          </p>
        </div>

        <div className="w-full h-px bg-steel/20" />

        <div className="space-y-4">
          <h2 className="text-2xl font-bold uppercase tracking-tight flex items-center gap-4">
            <span className="font-mono text-lime">02.</span>
            The System is the Product
          </h2>
          <p className="text-alloy leading-relaxed">
            Bold Star is not a collection of isolated items. It is a cohesive system. Each piece is designed to integrate, adapt, and perform within the larger framework.
          </p>
        </div>

        <div className="w-full h-px bg-steel/20" />

        <div className="space-y-4">
          <h2 className="text-2xl font-bold uppercase tracking-tight flex items-center gap-4">
            <span className="font-mono text-lime">03.</span>
            Mute the Noise
          </h2>
          <p className="text-alloy leading-relaxed">
            In an era of constant distraction, we choose silence. Our designs are stripped of the unnecessary. We communicate through structure, signal, and precision.
          </p>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card title="Visual Grammar" symbol="[V]" className="space-y-4">
          <ul className="space-y-4 text-sm text-alloy font-mono">
            <li className="flex items-center gap-4">
              <span className="text-graphite font-bold w-8">[ ]</span>
              Framing and containment
            </li>
            <li className="flex items-center gap-4">
              <span className="text-lime font-bold text-lg w-8">*</span>
              Origin and focus
            </li>
            <li className="flex items-center gap-4">
              <span className="text-graphite font-bold w-8">//</span>
              Flow and progression
            </li>
            <li className="flex items-center gap-4">
              <span className="text-graphite font-bold w-8">{'<_>'}</span>
              System and code
            </li>
          </ul>
        </Card>
        
        <Card title="Materials" symbol="[M]" className="space-y-4">
          <ul className="space-y-4 text-sm text-alloy font-mono">
            <li className="flex items-center gap-4">
              <div className="w-4 h-4 rounded-full bg-graphite" />
              Graphite Black
            </li>
            <li className="flex items-center gap-4">
              <div className="w-4 h-4 rounded-full bg-cloud border border-steel" />
              Cloud Surface
            </li>
            <li className="flex items-center gap-4">
              <div className="w-4 h-4 rounded-full bg-steel" />
              Steel Mist
            </li>
            <li className="flex items-center gap-4">
              <div className="w-4 h-4 rounded-full bg-lime" />
              Signal Lime
            </li>
          </ul>
        </Card>
      </div>
    </motion.div>
  );
}
