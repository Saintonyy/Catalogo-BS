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
  const [activeTab, setActiveTab] = useState<string>('All');
  const { addToCart } = useCart();

  const today = new Date();
  const dateStamp = `${String(today.getDate()).padStart(2, '0')}.${String(today.getMonth() + 1).padStart(2, '0')}.${String(today.getFullYear()).slice(-2)}`;

  const handleAddToCart = (e: React.MouseEvent, productId: string, dropId: string, itemIndex: number) => {
    e.stopPropagation();
    const product = {
      id: productId,
      name: `Item ${itemIndex + 1}`,
      price: '$240',
      image: `https://picsum.photos/seed/drop${dropId}${itemIndex}/600/600`,
      code: `BS-DR-${dropId}-${itemIndex + 1}`,
    };
    addToCart(product);
    setAddedToCart(productId);
    setTimeout(() => setAddedToCart(null), 2000);
  };

  const drops = [
    { id: '04', name: 'System Core', szn: '[SZN] RISE & SHINE', code: 'RS-01', status: 'Available', date: '12.03.26', items: 12 },
    { id: '05', name: 'Night Ops II', szn: '[SZN] DARK MATTER', code: 'DM-01', status: 'Upcoming', date: 'Oct 24', items: 8 },
    { id: '06', name: 'Urban Camo II', szn: '[SZN] SUNSHINE', code: 'SG-01', status: 'Sold Out', date: '07.07.26', items: 15 },
  ];

  const tabs = ['All', 'Available', 'Upcoming', 'Sold Out'];

  const filteredDrops = activeTab === 'All' ? drops : drops.filter(d => d.status === activeTab);

  const toggleSubscription = (dropId: string) => {
    setSubscribedDrops((prev) =>
      prev.includes(dropId) ? prev.filter((id) => id !== dropId) : [...prev, dropId]
    );
  };

  const handleQuickView = (dropId: string, itemIndex: number, status: string) => {
    setSelectedProduct({
      id: `${dropId}${itemIndex}`,
      name: `Item ${itemIndex + 1}`,
      code: `BS-DR-${dropId}-${itemIndex + 1}`,
      price: '$240',
      status,
      image: `https://picsum.photos/seed/drop${dropId}${itemIndex}/600/600${status === 'Sold Out' ? '?grayscale' : ''}`,
    });
    setIsQuickViewOpen(true);
  };

  const statusStyle = (status: string) => {
    if (status === 'Available') return 'text-lime border-lime/30 bg-lime/10';
    if (status === 'Upcoming') return 'text-alloy border-steel bg-steel/30';
    return 'text-alloy/40 border-steel/30 bg-steel/10';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-12"
    >
      {/* Page header */}
      <div className="border-b border-steel/30 pb-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            <span className="bs-date text-alloy/30 text-xs block mb-3">{dateStamp}</span>
            <h1 className="bs-headline text-5xl md:text-6xl text-graphite mb-3">
              Drops Hub<sup className="text-sm text-alloy/30 align-super font-normal">®</sup>
            </h1>
            <div className="flex items-center gap-2">
              <span className="bs-label text-alloy/30">[SZN] SS-26</span>
              <span className="text-alloy/20 font-mono text-xs">//</span>
              <span className="bs-label text-alloy/30">3 RELEASES</span>
              <span className="text-alloy/20 font-mono text-xs">//</span>
              <span className="bs-label text-lime/60">[ ★ ] ACTIVE</span>
            </div>
          </div>
          <div className="flex gap-1">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 bs-label transition-all duration-150 rounded-none border ${
                  activeTab === tab
                    ? 'text-lime border-lime/40 bg-lime/10'
                    : 'text-alloy/40 border-steel/30 hover:border-steel hover:text-alloy'
                }`}
              >
                {tab === 'All' ? '[ ALL ]' : `[ ${tab.toUpperCase()} ]`}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-20">
        {filteredDrops.map((drop) => {
          const isSubscribed = subscribedDrops.includes(drop.id);

          return (
            <section key={drop.id} className="relative">
              {/* Drop header */}
              <div className="mb-8 border-b border-steel/30 pb-5">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="bs-label text-alloy/30">[{drop.id}]</span>
                      <span className="bs-label text-alloy/20">·</span>
                      <span className="bs-date text-alloy/30 text-xs">{drop.date}</span>
                      <span className="text-alloy/20 font-mono text-xs">//</span>
                      <span className="bs-label text-alloy/30">{drop.items} PIECES</span>
                    </div>
                    <h2 className="bs-headline text-3xl text-graphite mb-1">
                      {drop.name}
                    </h2>
                    <div className="flex items-center gap-2">
                      <span className="bs-label text-alloy/30">{drop.szn}</span>
                      <span className="text-alloy/20 font-mono text-xs">//</span>
                      <span className="bs-label text-alloy/30">{drop.code}</span>
                      <span className="text-alloy/20 font-mono text-xs">//</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`bs-label px-3 py-1.5 border rounded-sm ${statusStyle(drop.status)}`}>
                      {drop.status === 'Available' ? '* LIVE' : drop.status === 'Upcoming' ? '// UPCOMING' : '[ SOLD OUT ]'}
                    </span>
                    {drop.status === 'Upcoming' && (
                      <Button
                        variant={isSubscribed ? 'primary' : 'ghost'}
                        size="sm"
                        onClick={() => toggleSubscription(drop.id)}
                      >
                        {isSubscribed ? <BellRing className="w-3 h-3 mr-2" /> : <Bell className="w-3 h-3 mr-2" />}
                        {isSubscribed ? '[ ALERT SET ]' : '[ NOTIFY ]'}
                      </Button>
                    )}
                  </div>
                </div>
              </div>

              {/* Product grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: drop.status === 'Available' ? 6 : 3 }).map((_, i) => (
                  <Card
                    key={i}
                    className="group cursor-pointer hover:border-lime/20 transition-all duration-300"
                    onClick={() => handleQuickView(drop.id, i, drop.status)}
                  >
                    {/* Card top */}
                    <div className="flex items-center justify-between mb-4">
                      <span className="bs-label text-alloy/30">BS-DR-{drop.id}-{i + 1}</span>
                      {drop.status === 'Available' && (
                        <span className="bs-label text-lime/60">ARCHIVE |#{String(i + 1).padStart(3, '0')}|</span>
                      )}
                      {drop.status === 'Upcoming' && (
                        <span className="bs-label text-alloy/30">// COMING</span>
                      )}
                      {drop.status === 'Sold Out' && (
                        <span className="bs-label text-alloy/20">[ CLOSED ]</span>
                      )}
                    </div>

                    <div className="aspect-square bg-steel/20 rounded-xl mb-5 flex items-center justify-center relative overflow-hidden">
                      <img
                        src={`https://picsum.photos/seed/drop${drop.id}${i}/600/600${drop.status === 'Sold Out' ? '?grayscale' : ''}`}
                        alt={`Product ${i}`}
                        className={`object-cover w-full h-full mix-blend-multiply group-hover:scale-105 transition-transform duration-500 ${drop.status === 'Sold Out' ? 'opacity-40' : 'opacity-80'}`}
                        referrerPolicy="no-referrer"
                      />
                      {drop.status === 'Available' && (
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-cloud/20 backdrop-blur-[2px]">
                          <Button
                            variant="primary"
                            size="sm"
                            onClick={(e) => handleAddToCart(e, `${drop.id}-${i}`, drop.id, i)}
                            className="shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
                          >
                            {addedToCart === `${drop.id}-${i}` ? (
                              <><Check className="w-3 h-3 mr-2" /> [ ADDED ]</>
                            ) : (
                              <><ShoppingBag className="w-3 h-3 mr-2" /> [ QUICK_ADD ]</>
                            )}
                          </Button>
                        </div>
                      )}
                      {drop.status === 'Sold Out' && (
                        <div className="absolute inset-0 flex items-center justify-center bg-cloud/60 backdrop-blur-sm">
                          <span className="bs-label text-alloy/60 border border-steel/50 px-4 py-2">[ SOLD OUT ]</span>
                        </div>
                      )}
                    </div>

                    <div className="flex justify-between items-end">
                      <div>
                        <h4 className="font-bold text-sm uppercase tracking-tight text-graphite group-hover:text-lime transition-colors mb-1">
                          Item {i + 1}
                        </h4>
                        <span className="bs-label text-alloy/40">{drop.szn} // {drop.code}</span>
                      </div>
                      <div className="font-mono font-bold text-sm text-graphite">$240</div>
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
