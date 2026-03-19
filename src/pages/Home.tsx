import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { QuickViewModal, QuickViewProduct } from '../components/ui/QuickViewModal';

import { ShoppingBag, Check } from 'lucide-react';
import { useCart } from '../context/CartContext';

export function Home() {
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<QuickViewProduct | null>(null);
  const [addedToCart, setAddedToCart] = useState<number | null>(null);
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent, item: number) => {
    e.stopPropagation();
    const product = {
      id: `home-item-${item}`,
      name: `Product ${item}`,
      price: '$240',
      image: `https://picsum.photos/seed/product${item}/600/600`,
      code: `BS-CORE-0${item}`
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
      image: `https://picsum.photos/seed/boldstar${item}/600/600`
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
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl neo-surface p-8 md:p-16 flex flex-col items-start justify-center min-h-[60vh]">
        <div className="absolute top-8 left-8 font-mono text-lime text-xl">*</div>
        <div className="absolute bottom-8 right-8 font-mono text-alloy text-sm">{'<_>'}</div>
        
        <div className="max-w-2xl z-10">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter uppercase mb-6 text-graphite leading-none">
            The New <br /> Standard
          </h1>
          <p className="text-lg md:text-xl text-alloy mb-10 max-w-lg leading-relaxed">
            Bold Star is a digital experience hybrid between a brand hub, archive, and drops platform.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button variant="primary" size="lg" symbol="*">
              Explore Drops
            </Button>
            <Button variant="secondary" size="lg" symbol="[A]">
              View Archive
            </Button>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-steel/20 to-transparent pointer-events-none" />
      </section>

      {/* Active Drop Section */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold tracking-tight uppercase flex items-center gap-3">
            <span className="text-lime font-mono">*</span>
            Active Drop
          </h2>
          <Link to="/drops" className="text-sm font-medium text-alloy hover:text-graphite flex items-center gap-1">
            View All <span className="font-mono">{'//'}</span>
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((item) => (
            <Card 
              key={item} 
              title={`SYSTEM_ITEM_00${item}`} 
              symbol={`[D${item}]`} 
              className="group cursor-pointer transition-all duration-300 hover:-translate-y-1"
              onClick={() => handleQuickView(item)}
            >
              <div className="aspect-square neo-inset rounded-xl mb-6 flex items-center justify-center relative overflow-hidden group/img">
                <img 
                  src={`https://picsum.photos/seed/boldstar${item}/600/600`} 
                  alt={`Product ${item}`}
                  className="object-cover w-full h-full mix-blend-multiply opacity-70 group-hover/img:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                
                {/* Status indicator */}
                <div className="absolute top-4 right-4 flex items-center gap-2 bg-cloud/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-lime/20 z-10">
                  <span className="w-1.5 h-1.5 bg-lime rounded-full animate-pulse shadow-[0_0_8px_rgba(233,255,96,0.8)]" />
                  <span className="text-[9px] font-bold text-lime uppercase tracking-widest">ACTIVE</span>
                </div>
                
                {/* Quick Add Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 bg-cloud/40 backdrop-blur-[4px]">
                  <Button 
                    variant="primary" 
                    size="sm" 
                    onClick={(e) => handleAddToCart(e, item)}
                    className="shadow-2xl transform translate-y-8 group-hover:translate-y-0 transition-all duration-500 font-mono text-[10px] tracking-[0.2em]"
                  >
                    {addedToCart === item ? (
                      <span className="flex items-center gap-2"><Check className="w-3 h-3" /> [ ADDED ]</span>
                    ) : (
                      <span className="flex items-center gap-2"><ShoppingBag className="w-3 h-3" /> [ QUICK_ADD ]</span>
                    )}
                  </Button>
                </div>
              </div>

              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <h4 className="font-bold text-sm uppercase tracking-tight text-graphite group-hover:text-lime transition-colors">Technical Jacket</h4>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-alloy font-mono tracking-widest">BS-TJ-0{item}</span>
                    <span className="text-[10px] text-alloy/30 font-mono">//</span>
                    <span className="text-[10px] text-alloy font-mono tracking-widest">CORE_V1</span>
                  </div>
                </div>
                <div className="font-mono font-bold text-sm text-lime">
                  $240.00
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Manifesto Teaser */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="neo-dark text-graphite border-lime/10 p-12 flex flex-col justify-center min-h-[450px] relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute -right-20 -bottom-20 w-64 h-64 border border-lime/5 rounded-full pointer-events-none" />
          <div className="absolute -right-10 -bottom-10 w-48 h-48 border border-lime/10 rounded-full pointer-events-none" />
          
          <div className="relative z-10">
            <span className="text-lime font-mono text-3xl mb-8 block">{'//'}</span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase mb-6 leading-none">
              System <br /> Manifesto
            </h2>
            <p className="text-alloy mb-10 leading-relaxed max-w-md font-mono text-sm uppercase tracking-wider opacity-80">
              We build tools for the modern operative. Function dictates form. Aesthetics follow utility. The system is the product.
            </p>
            <Button variant="primary" size="lg" symbol="*">
              Read Manifesto
            </Button>
          </div>
        </Card>
        
        <div className="grid grid-rows-2 gap-8">
          <Card 
            title="SYSTEM_ARCHIVE" 
            symbol="[A]" 
            className="flex flex-col justify-center cursor-pointer hover:border-lime/30 transition-all duration-300 group/archive"
          >
            <h3 className="text-2xl font-bold uppercase mb-3 group-hover:text-lime transition-colors">Past Collections</h3>
            <p className="text-alloy text-xs font-mono uppercase tracking-widest opacity-60">Explore the history of Bold Star.</p>
          </Card>
          <Card 
            title="OPERATIVE_PROFILE" 
            symbol="<_>" 
            className="flex flex-col justify-center cursor-pointer hover:border-lime/30 transition-all duration-300 group/profile"
          >
            <h3 className="text-2xl font-bold uppercase mb-3 group-hover:text-lime transition-colors">User Dashboard</h3>
            <p className="text-alloy text-xs font-mono uppercase tracking-widest opacity-60">Manage orders and saved items.</p>
          </Card>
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
