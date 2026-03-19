import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag, Ruler, Check, ArrowRight } from 'lucide-react';
import { Button } from './Button';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

export interface QuickViewProduct {
  id: string;
  name: string;
  code: string;
  price: string;
  status: string;
  image: string;
}

interface QuickViewModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: QuickViewProduct | null;
}

export function QuickViewModal({ isOpen, onClose, product }: QuickViewModalProps) {
  const [selectedSize, setSelectedSize] = useState<string>('L');
  const [isAdded, setIsAdded] = useState(false);
  const { addToCart } = useCart();
  const sizes = ['S', 'M', 'L', 'XL'];

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!product) return null;

  const isSoldOut = product.status === 'Sold Out';
  const isUpcoming = product.status === 'Upcoming';

  const handleAddToCart = () => {
    if (isSoldOut || isUpcoming) return;
    addToCart(product, selectedSize);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Modal Container */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="bg-cloud w-full max-w-4xl max-h-[90vh] rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row pointer-events-auto relative border border-steel/50"
            >
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 p-2 bg-cloud/80 backdrop-blur-md rounded-full text-alloy hover:text-graphite hover:bg-steel/50 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Left: Image */}
              <div className="w-full md:w-1/2 bg-steel/20 relative h-64 md:h-auto neo-inset">
                <img
                  src={product.image}
                  alt={product.name}
                  className={`w-full h-full object-cover mix-blend-multiply ${isSoldOut ? 'opacity-50 grayscale' : 'opacity-90'}`}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4">
                  <span className={`font-mono text-xs px-2 py-1 rounded-sm uppercase tracking-widest ${
                    isSoldOut ? 'bg-graphite text-cloud' : 
                    isUpcoming ? 'bg-graphite text-cloud' : 
                    'bg-lime text-cloud font-bold'
                  }`}>
                    {isSoldOut ? 'Sold Out' : isUpcoming ? 'Coming Soon' : 'Available'}
                  </span>
                </div>
              </div>

              {/* Right: Details */}
              <div className="w-full md:w-1/2 p-6 md:p-10 overflow-y-auto flex flex-col">
                <div className="mb-2">
                  <span className="font-mono text-xs text-alloy uppercase tracking-widest">
                    {product.code}
                  </span>
                </div>
                
                <h2 className="text-3xl font-bold uppercase tracking-tighter leading-none mb-4">
                  {product.name}
                </h2>
                
                <div className="font-mono text-xl font-bold text-graphite mb-8">
                  {product.price}
                </div>

                {/* Size Selector */}
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between items-center">
                    <span className="font-mono text-xs text-alloy uppercase tracking-widest">Select Size</span>
                    <button className="font-mono text-xs text-graphite uppercase tracking-widest flex items-center gap-1 hover:underline">
                      <Ruler className="w-3 h-3" /> Guide
                    </button>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {sizes.map(size => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        disabled={isSoldOut || isUpcoming}
                        className={`py-2 font-mono text-sm font-bold rounded-lg transition-all ${
                          selectedSize === size && !isSoldOut && !isUpcoming
                            ? 'neo-dark text-lime' 
                            : isSoldOut || isUpcoming
                              ? 'bg-steel/20 text-alloy cursor-not-allowed'
                              : 'bg-cloud text-graphite border border-steel/50 hover:border-graphite/30 neo-surface'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-auto space-y-4">
                  <div className="space-y-4">
                    <Button 
                      variant="primary" 
                      size="lg" 
                      className="w-full flex items-center justify-center gap-3 h-14"
                      disabled={isSoldOut || isUpcoming}
                      onClick={handleAddToCart}
                    >
                      {isAdded ? (
                        <><Check className="w-5 h-5" /> Added to Bag</>
                      ) : (
                        <><ShoppingBag className="w-5 h-5" /> {isSoldOut ? 'Sold Out' : isUpcoming ? 'Notify Me' : 'Add to Bag'}</>
                      )}
                    </Button>
                    
                    {isAdded && (
                      <motion.div 
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex justify-center"
                      >
                        <Link 
                          to="/cart" 
                          onClick={onClose}
                          className="text-lime font-mono text-xs uppercase tracking-[0.2em] flex items-center gap-2 hover:underline"
                        >
                          View Bag <ArrowRight className="w-3 h-3" />
                        </Link>
                      </motion.div>
                    )}
                  </div>
                  
                  <Link 
                    to={`/product/${product.id}`}
                    onClick={onClose}
                    className="block text-center font-mono text-xs text-alloy uppercase tracking-widest hover:text-graphite transition-colors py-2"
                  >
                    View Full Details //
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
