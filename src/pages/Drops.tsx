import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Bell, BellRing, ShoppingBag, Check } from 'lucide-react';
import { QuickViewModal, QuickViewProduct } from '../components/ui/QuickViewModal';
import { useCart } from '../context/CartContext';

export function Drops() {
  const [subscribedDrops, setSubscribedDrops] = useState<string[]>([]);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<QuickViewProduct | null>(null);
  const [addedToCart, setAddedToCart] = useState<string | null>(null);
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent, productId: string, dropId: string, itemIndex: number) => {
    e.stopPropagation();
    const product = {
      id: productId,
      name: `Item ${itemIndex + 1}`,
      price: '$240',
      image: `https://picsum.photos/seed/drop${dropId}${itemIndex}/600/600`,
      code: `BS-DR-${dropId}-${itemIndex + 1}`
    };
    addToCart(product);
    setAddedToCart(productId);
    setTimeout(() => setAddedToCart(null), 2000);
  };

  const drops = [
    { id: '04', name: 'System Core', status: 'Available', date: 'Now', items: 12 },
    { id: '05', name: 'Night Ops II', status: 'Upcoming', date: 'Oct 24', items: 8 },
    { id: '06', name: 'Urban Camo II', status: 'Sold Out', date: 'Past', items: 15 },
  ];

  const toggleSubscription = (dropId: string) => {
    setSubscribedDrops(prev => 
      prev.includes(dropId) 
        ? prev.filter(id => id !== dropId)
        : [...prev, dropId]
    );
  };

  const handleQuickView = (dropId: string, itemIndex: number, status: string) => {
    setSelectedProduct({
      id: `${dropId}${itemIndex}`,
      name: `Item ${itemIndex + 1}`,
      code: `BS-DR-${dropId}-${itemIndex + 1}`,
      price: '$240',
      status: status,
      image: `https://picsum.photos/seed/drop${dropId}${itemIndex}/600/600${status === 'Sold Out' ? '?grayscale' : ''}`
    });
    setIsQuickViewOpen(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-12"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-steel/50 pb-8">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase mb-4 flex items-center gap-4">
            <span className="text-lime font-mono">*</span>
            Drops Hub
          </h1>
          <p className="text-alloy max-w-xl">
            The central hub for all Bold Star releases. Current, upcoming, and past drops.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="primary" size="sm">All</Button>
          <Button variant="ghost" size="sm">Available</Button>
          <Button variant="ghost" size="sm">Upcoming</Button>
        </div>
      </div>

      <div className="space-y-16">
        {drops.map((drop, idx) => {
          const isSubscribed = subscribedDrops.includes(drop.id);
          
          return (
            <section key={drop.id} className="relative">
              <div className="bg-cloud/90 backdrop-blur py-4 mb-8 flex flex-col md:flex-row md:items-center justify-between border-b border-steel/30 gap-4">
                <h2 className="text-2xl font-bold uppercase tracking-tight flex items-center gap-4">
                  <span className="font-mono text-alloy">[{drop.id}]</span>
                  {drop.name}
                  {drop.status === 'Available' && <span className="text-lime font-mono text-xl animate-pulse">*</span>}
                </h2>
                <div className="flex items-center gap-4">
                  <span className="font-mono text-sm text-alloy">{drop.date}</span>
                  <span className="font-mono text-sm text-alloy hidden sm:inline-block">//</span>
                  <span className="font-mono text-sm text-alloy hidden sm:inline-block">{drop.status}</span>
                  
                  {drop.status === 'Upcoming' && (
                    <Button 
                      variant={isSubscribed ? 'primary' : 'ghost'} 
                      size="sm"
                      onClick={() => toggleSubscription(drop.id)}
                      className={!isSubscribed ? 'border border-graphite/20' : ''}
                    >
                      {isSubscribed ? <BellRing className="w-4 h-4 mr-2" /> : <Bell className="w-4 h-4 mr-2" />}
                      {isSubscribed ? 'Alert Set' : 'Notify Me'}
                    </Button>
                  )}
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: drop.status === 'Available' ? 6 : 3 }).map((_, i) => (
                  <Card 
                    key={i} 
                    className="group cursor-pointer hover:shadow-lg transition-shadow"
                    onClick={() => handleQuickView(drop.id, i, drop.status)}
                  >
                    <div className="aspect-square bg-steel/20 rounded-xl mb-6 flex items-center justify-center relative overflow-hidden">
                      <img 
                        src={`https://picsum.photos/seed/drop${drop.id}${i}/600/600${drop.status === 'Sold Out' ? '?grayscale' : ''}`} 
                        alt={`Product ${i}`}
                        className={`object-cover w-full h-full mix-blend-multiply opacity-80 group-hover:scale-105 transition-transform duration-500 ${drop.status === 'Sold Out' ? 'opacity-50' : ''}`}
                        referrerPolicy="no-referrer"
                      />
                      {drop.status === 'Available' && (
                        <div className="absolute top-4 right-4 bg-lime text-cloud text-xs font-bold px-2 py-1 rounded-sm uppercase tracking-wider z-10">
                          Available
                        </div>
                      )}
                      
                      {/* Quick Add Button */}
                      {drop.status === 'Available' && (
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-cloud/20 backdrop-blur-[2px]">
                          <Button 
                            variant="primary" 
                            size="sm" 
                            onClick={(e) => handleAddToCart(e, `${drop.id}-${i}`, drop.id, i)}
                            className="shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
                          >
                            {addedToCart === `${drop.id}-${i}` ? (
                              <><Check className="w-4 h-4 mr-2" /> Added</>
                            ) : (
                              <><ShoppingBag className="w-4 h-4 mr-2" /> Quick Add</>
                            )}
                          </Button>
                        </div>
                      )}

                      {drop.status === 'Upcoming' && (
                        <div className="absolute top-4 right-4 bg-graphite text-cloud text-xs font-bold px-2 py-1 rounded-sm uppercase tracking-wider">
                          Coming Soon
                        </div>
                      )}
                      {drop.status === 'Sold Out' && (
                        <div className="absolute inset-0 flex items-center justify-center bg-cloud/50 backdrop-blur-sm">
                          <div className="bg-graphite text-cloud text-sm font-bold px-4 py-2 rounded-sm uppercase tracking-wider">
                            Sold Out
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="flex justify-between items-end">
                      <div>
                        <h4 className="font-bold text-lg mb-1 uppercase">Item {i+1}</h4>
                        <p className="text-alloy text-sm font-mono">BS-DR-{drop.id}-{i+1}</p>
                      </div>
                      <div className="font-mono font-medium text-graphite">
                        $240
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      <QuickViewModal 
        isOpen={isQuickViewOpen} 
        onClose={() => setIsQuickViewOpen(false)} 
        product={selectedProduct} 
      />
    </motion.div>
  );
}
