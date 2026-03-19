import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { QuickViewModal, QuickViewProduct } from '../components/ui/QuickViewModal';
import { BrandMark } from '../components/ui/BrandMark';
import { ShoppingBag, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';

export function Home() {
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<QuickViewProduct | null>(null);
  const [addedToCart, setAddedToCart] = useState<number | null>(null);
  const { addToCart } = useCart();

  const today = new Date();
  const dateStamp = `${String(today.getDate()).padStart(2, '0')}.${String(today.getMonth() + 1).padStart(2, '0')}.${String(today.getFullYear()).slice(-2)}`;

  const handleAddToCart = (e: React.MouseEvent, item: number) => {
    e.stopPropagation();
    const product = {
      id: `home-item-${item}`,
      name: `Technical Jacket 0${item}`,
      price: '$240',
      image: `https://picsum.photos/seed/product${item}/600/600`,
      code: `BS-CORE-0${item}`,
    };
    addToCart(product);
    setAddedToCart(item);
    setTimeout(() => setAddedToCart(null), 2000);
  };

  const handleQuickView = (item: number) => {
    setSelectedProduct({
      id: `0${item}`,
      name: 'Technical Jacket',
      code: `BS-TJ-0${item}`,
      price: '$240',
      status: 'Available',
      image: `https://picsum.photos/seed/boldstar${item}/600/600`,
    });
    setIsQuickViewOpen(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-16"
    >
      {/* Hero */}
      <section className="relative overflow-hidden rounded-2xl neo-surface p-8 md:p-14 flex flex-col items-start justify-center min-h-[62vh]">
        {/* Top system label */}
        <div className="absolute top-6 left-8 flex items-center gap-3">
          <span className="bs-date text-alloy/40 text-xs">{dateStamp}</span>
          <span className="text-alloy/20 font-mono text-xs">//</span>
          <span className="bs-label text-alloy/30">DROP 04 · SS-26</span>
          <span className="text-alloy/20 font-mono text-xs">//</span>
          <span className="bs-label text-lime/60">ACTIVE *</span>
        </div>

        {/* Bottom-right code */}
        <div className="absolute bottom-6 right-8 bs-label text-alloy/20">{'<_> SG-01'}</div>

        <div className="max-w-2xl z-10 mt-8">
          {/* Small brand mark above headline */}
          <div className="flex items-center gap-3 mb-6">
            <BrandMark size="sm" variant="light" />
            <span className="bs-label text-alloy/40">BRAND OPERATING SYSTEM</span>
          </div>

          <h1 className="bs-headline text-6xl md:text-8xl text-graphite mb-6 leading-none">
            The New<br />Standard<sup className="text-lg text-alloy/30 align-super font-normal">®</sup>
          </h1>

          <div className="flex items-center gap-3 mb-6">
            <span className="bs-label text-alloy/40">[SZN] RISE &amp; SHINE</span>
            <span className="text-alloy/20 font-mono">//</span>
            <span className="bs-label text-alloy/40">RS-01</span>
            <span className="text-alloy/20 font-mono">//</span>
          </div>

          <p className="text-base text-alloy mb-10 max-w-lg leading-relaxed font-mono">
            Archive · Drops · Cultura. Bold Star es un sistema de marca digital: objeto, código, archivo y deseo.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link to="/drops">
              <Button variant="primary" size="lg">[ EXPLORE DROPS ]</Button>
            </Link>
            <Link to="/archive">
              <Button variant="secondary" size="lg">ARCHIVE //</Button>
            </Link>
          </div>
        </div>

        <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-steel/20 to-transparent pointer-events-none" />
      </section>

      {/* Active Drop */}
      <section>
        <div className="flex items-center justify-between mb-8 border-b border-steel/30 pb-5">
          <div>
            <div className="bs-label text-alloy/40 mb-1">[ ACTIVE DROP ]</div>
            <h2 className="bs-headline text-2xl text-graphite">
              Drop 04 — System Core
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <span className="bs-label text-alloy/30">SS-26 // 12 PIECES</span>
            <Link to="/drops" className="bs-label text-lime/80 hover:text-lime transition-colors">
              VIEW ALL //
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((item) => (
            <Card
              key={item}
              className="group cursor-pointer transition-all duration-300 hover:-translate-y-1"
              onClick={() => handleQuickView(item)}
            >
              {/* Archive number header */}
              <div className="flex items-center justify-between mb-4">
                <span className="bs-label text-alloy/30">BS-CORE-0{item}</span>
                <span className="bs-label text-lime/70">ACTIVE *</span>
              </div>

              <div className="aspect-square neo-inset rounded-xl mb-5 flex items-center justify-center relative overflow-hidden group/img">
                <img
                  src={`https://picsum.photos/seed/boldstar${item}/600/600`}
                  alt={`Product ${item}`}
                  className="object-cover w-full h-full mix-blend-multiply opacity-70 group-hover/img:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 bg-cloud/40 backdrop-blur-[4px]">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={(e) => handleAddToCart(e, item)}
                    className="shadow-2xl transform translate-y-8 group-hover:translate-y-0 transition-all duration-500"
                  >
                    {addedToCart === item ? (
                      <span className="flex items-center gap-2"><Check className="w-3 h-3" /> [ ADDED ]</span>
                    ) : (
                      <span className="flex items-center gap-2"><ShoppingBag className="w-3 h-3" /> [ QUICK_ADD ]</span>
                    )}
                  </Button>
                </div>
              </div>

              <div className="flex justify-between items-end">
                <div>
                  <h4 className="font-bold text-sm uppercase tracking-tight text-graphite group-hover:text-lime transition-colors mb-1">
                    Technical Jacket
                  </h4>
                  <div className="flex items-center gap-2">
                    <span className="bs-code text-alloy">ARCHIVE</span>
                    <span className="bs-code text-alloy/30">|</span>
                    <span className="bs-code text-alloy">#00{item}</span>
                    <span className="bs-code text-alloy/30">|</span>
                  </div>
                </div>
                <div className="font-mono font-bold text-sm text-lime">$240</div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Manifesto + Quick access */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="neo-dark text-graphite border-lime/10 p-12 flex flex-col justify-between min-h-[460px] relative overflow-hidden">
          <div className="relative z-10">
            {/* Header */}
            <div className="flex items-center justify-between mb-10">
              <BrandMark size="md" variant="light" />
              <span className="bs-label text-alloy/30">[ MANIFESTO ]</span>
            </div>

            <h2 className="bs-headline text-5xl md:text-6xl mb-6 leading-none">
              System<br />Manifesto<sup className="text-sm text-alloy/30 align-super font-normal">®</sup>
            </h2>
            <p className="text-alloy mb-10 font-mono text-xs uppercase tracking-wider leading-relaxed opacity-70 max-w-xs">
              Function dictates form. Aesthetics follow utility. The system is the product.
            </p>
          </div>
          <div className="flex items-center justify-between">
            <Link to="/manifesto">
              <Button variant="primary" size="lg">[ READ MANIFESTO ]</Button>
            </Link>
            <div className="bs-label text-alloy/20">
              <div>© 2026</div>
              <div>MX</div>
            </div>
          </div>

          {/* Decorative */}
          <div className="absolute -right-16 -bottom-16 opacity-5">
            <BrandMark size="xl" variant="light" />
          </div>
        </Card>

        <div className="grid grid-rows-2 gap-8">
          <Link to="/archive">
            <Card className="flex flex-col justify-between cursor-pointer hover:border-lime/30 transition-all duration-300 group/archive h-full">
              <div className="flex items-center justify-between">
                <span className="bs-label text-alloy/30">[ ARC ] SYSTEM_ARCHIVE</span>
                <span className="bs-label text-alloy/20">→</span>
              </div>
              <div>
                <h3 className="bs-headline text-3xl text-graphite group-hover/archive:text-lime transition-colors mb-2">Past Collections</h3>
                <p className="bs-label text-alloy/40">FW24 · SS25 · SS26 // 3 DROPS // 35 PIECES</p>
              </div>
            </Card>
          </Link>
          <Link to="/profile">
            <Card className="flex flex-col justify-between cursor-pointer hover:border-lime/30 transition-all duration-300 group/profile h-full">
              <div className="flex items-center justify-between">
                <span className="bs-label text-alloy/30">{'<_>'} OPERATIVE_PROFILE</span>
                <span className="bs-label text-alloy/20">→</span>
              </div>
              <div>
                <h3 className="bs-headline text-3xl text-graphite group-hover/profile:text-lime transition-colors mb-2">User Dashboard</h3>
                <p className="bs-label text-alloy/40">ORDERS · SAVED · SETTINGS // MEMBER</p>
              </div>
            </Card>
          </Link>
        </div>
      </section>

      <QuickViewModal
        isOpen={isQuickViewOpen}
        onClose={() => setIsQuickViewOpen(false)}
        product={selectedProduct}
      />
    </motion.div>
  );
}
