import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useParams, Link } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ShoppingBag, Bookmark, Share2, Ruler, ShieldAlert, Check, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

export function ProductDetail() {
  const { id } = useParams();
  const [selectedSize, setSelectedSize] = useState<string>('L');
  const [isSaved, setIsSaved] = useState(false);
  const [isAdded, setIsAdded] = useState(false);
  const { addToCart } = useCart();

  // Mock product data
  const product = {
    id: id || '01',
    name: 'Ghost Shell Anorak',
    code: `BS-DR-05-${id || '01'}`,
    price: '$320.00',
    status: id === 'soldout' ? 'Sold Out' : id === 'lowstock' ? 'Low Stock' : 'Available',
    description: 'Engineered for high-mobility urban environments. The Ghost Shell Anorak features a multi-layered weather-resistant membrane with concealed tactical pockets. Designed as a modular outer layer for the Night Ops II collection.',
    fabrication: [
      '3L Waterproof Breathable Membrane',
      'Taped Seams (Internal)',
      'Matte Black AquaGuard Zippers',
      'Articulated Sleeve Construction'
    ],
    fit: 'Oversized / Boxy. Size down for a standard fit.',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [
      `https://picsum.photos/seed/product${id || '1'}a/800/1000${id === 'soldout' ? '?grayscale' : ''}`,
      `https://picsum.photos/seed/product${id || '1'}b/800/1000${id === 'soldout' ? '?grayscale' : ''}`,
      `https://picsum.photos/seed/product${id || '1'}c/800/1000${id === 'soldout' ? '?grayscale' : ''}`,
    ]
  };

  const isSoldOut = product.status === 'Sold Out';
  const isLowStock = product.status === 'Low Stock';

  const handleAddToCart = () => {
    if (isSoldOut) return;
    
    addToCart({
      ...product,
      image: product.images[0]
    }, selectedSize);
    
    setIsAdded(true);
    setTimeout(() => setIsAdded(null), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-7xl mx-auto space-y-16 pb-24"
    >
      {/* Breadcrumb */}
      <div className="font-mono text-xs text-alloy uppercase tracking-wider flex items-center gap-2">
        <span>Archive</span>
        <span>//</span>
        <span>Night Ops II</span>
        <span>//</span>
        <span className="text-graphite font-bold">{product.code}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 relative">
        {/* Left: Gallery */}
        <div className="lg:col-span-7 space-y-4">
          <div className="aspect-[4/5] bg-steel/20 rounded-xl overflow-hidden relative neo-inset">
            <img 
              src={product.images[0]} 
              alt={product.name}
              className="w-full h-full object-cover mix-blend-multiply opacity-90"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-4 left-4">
              <span className={`font-mono text-xs px-2 py-1 rounded-sm uppercase tracking-widest ${
                isSoldOut ? 'bg-graphite text-cloud' :
                isLowStock ? 'bg-alloy text-cloud' :
                'bg-lime text-cloud font-bold'
              }`}>
                [ {product.status} ]
              </span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {product.images.slice(1).map((img, idx) => (
              <div key={idx} className="aspect-square bg-steel/20 rounded-xl overflow-hidden neo-inset">
                <img 
                  src={img} 
                  alt={`${product.name} detail ${idx + 1}`}
                  className="w-full h-full object-cover mix-blend-multiply opacity-80 hover:opacity-100 transition-opacity"
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Right: Info & Actions (Sticky on Desktop) */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24 space-y-10">
            
            {/* Header */}
            <div>
              <div className="flex justify-between items-start mb-2">
                <h1 className="text-3xl md:text-4xl font-bold uppercase tracking-tighter leading-none">
                  {product.name}
                </h1>
                <div className="flex gap-2">
                  <button onClick={() => setIsSaved(!isSaved)} className={`p-2 rounded-full transition-colors ${isSaved ? 'text-lime neo-dark' : 'text-alloy hover:text-graphite hover:bg-steel/20'}`}>
                    <Bookmark className="w-5 h-5" fill={isSaved ? "currentColor" : "none"} />
                  </button>
                  <button className="p-2 rounded-full text-alloy hover:text-graphite hover:bg-steel/20 transition-colors">
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <div className="flex items-center gap-4 font-mono text-sm">
                <span className="text-alloy">{product.code}</span>
                <span className="text-alloy">//</span>
                <span className="text-graphite font-bold text-xl">{product.price}</span>
              </div>
            </div>

            {/* Size Selector */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="font-mono text-xs text-alloy uppercase tracking-widest">Select Size</span>
                <button className="font-mono text-xs text-graphite uppercase tracking-widest flex items-center gap-1 hover:underline">
                  <Ruler className="w-3 h-3" /> Size Guide
                </button>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    disabled={isSoldOut}
                    className={`py-3 font-mono text-sm font-bold rounded-lg transition-all ${
                      selectedSize === size && !isSoldOut
                        ? 'neo-dark text-lime' 
                        : isSoldOut
                          ? 'bg-steel/20 text-alloy cursor-not-allowed'
                          : 'bg-cloud text-graphite border border-steel/50 hover:border-graphite/30 neo-surface'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:block">
              {isLowStock && (
                <p className="text-lime font-mono text-xs uppercase tracking-widest mb-3 animate-pulse">
                  * Low stock - Order soon
                </p>
              )}
              <div className="space-y-4">
                <Button 
                  variant="primary" 
                  size="lg" 
                  className="w-full text-lg h-14 flex items-center justify-center gap-3"
                  disabled={isSoldOut}
                  onClick={handleAddToCart}
                >
                  {isAdded ? (
                    <><Check className="w-5 h-5" /> Added to Bag</>
                  ) : (
                    <><ShoppingBag className="w-5 h-5" /> {isSoldOut ? 'Sold Out' : 'Add to Bag'}</>
                  )}
                </Button>
                
                {isAdded && (
                  <motion.div 
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex justify-center"
                  >
                    <Link to="/cart" className="text-lime font-mono text-xs uppercase tracking-[0.2em] flex items-center gap-2 hover:underline">
                      View Bag <ArrowRight className="w-3 h-3" />
                    </Link>
                  </motion.div>
                )}
              </div>
            </div>

            {/* Technical Specs */}
            <div className="space-y-8 pt-8 border-t border-steel/50">
              <div>
                <span className="font-mono text-xs text-alloy uppercase tracking-widest block mb-3">Description //</span>
                <p className="text-graphite/90 leading-relaxed text-sm">
                  {product.description}
                </p>
              </div>

              <div>
                <span className="font-mono text-xs text-alloy uppercase tracking-widest block mb-3">Fabrication //</span>
                <ul className="space-y-2">
                  {product.fabrication.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 font-mono text-xs text-graphite/80">
                      <span className="text-lime mt-0.5">*</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="neo-surface p-4 rounded-xl border border-steel/30 flex items-start gap-3">
                <ShieldAlert className="w-5 h-5 text-alloy shrink-0" />
                <div>
                  <span className="font-mono text-xs font-bold uppercase block mb-1">Fit Notes</span>
                  <p className="text-xs text-alloy">{product.fit}</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* From the Archive (Related) */}
      <div className="pt-24 border-t border-steel/30">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold uppercase tracking-tight flex items-center gap-3">
            <span className="text-lime font-mono">*</span>
            From the Archive
          </h2>
          <Button variant="ghost" size="sm">View All</Button>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <Card key={i} className="p-4 group cursor-pointer hover:bg-steel/10 transition-colors">
              <div className="aspect-[3/4] bg-steel/20 rounded-lg mb-4 overflow-hidden relative">
                <img 
                  src={`https://picsum.photos/seed/related${i}/400/600?grayscale`} 
                  alt={`Related item ${i}`}
                  className="object-cover w-full h-full mix-blend-multiply opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-bold text-sm mb-1 uppercase">Related Artifact {i+1}</h4>
                  <p className="text-alloy text-xs font-mono">BS-AR-0{i+1}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Mobile Sticky CTA */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 p-4 bg-cloud/90 backdrop-blur-md border-t border-steel/50 z-50">
        {isLowStock && (
          <p className="text-lime font-mono text-xs uppercase tracking-widest mb-2 text-center animate-pulse">
            * Low stock - Order soon
          </p>
        )}
        <Button 
          variant="primary" 
          size="lg" 
          className="w-full flex items-center justify-center gap-3"
          disabled={isSoldOut}
          onClick={handleAddToCart}
        >
          {isAdded ? (
            <><Check className="w-5 h-5" /> Added</>
          ) : (
            <><ShoppingBag className="w-5 h-5" /> {isSoldOut ? 'Sold Out' : `Add to Bag - ${product.price}`}</>
          )}
        </Button>
      </div>
    </motion.div>
  );
}
