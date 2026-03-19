import React from 'react';
import { motion } from 'motion/react';
import { useCart } from '../context/CartContext';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Cart() {
  const { cart, removeFromCart, updateQuantity, cartTotal, cartCount } = useCart();

  if (cart.length === 0) {
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-8"
      >
        <div className="w-24 h-24 rounded-full neo-inset flex items-center justify-center text-alloy">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <div className="space-y-2">
          <h2 className="text-3xl font-bold uppercase tracking-tighter">Your bag is empty</h2>
          <p className="text-alloy font-mono text-sm uppercase tracking-widest">[ system_status: idle ]</p>
        </div>
        <Link to="/home">
          <Button variant="primary">
            Start Shopping <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-6xl mx-auto space-y-12 pb-20"
    >
      <div className="border-b border-steel/50 pb-8">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase flex items-center gap-4">
          <span className="text-lime font-mono">*</span>
          Shopping Bag
          <span className="text-alloy text-lg font-mono ml-auto">[{cartCount} items]</span>
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-6">
          {cart.map((item) => (
            <Card key={`${item.id}-${item.size}`} className="p-4 md:p-6">
              <div className="flex gap-6">
                <div className="w-24 h-24 md:w-32 md:h-32 bg-steel/20 rounded-xl overflow-hidden flex-shrink-0">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover mix-blend-multiply opacity-80"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                <div className="flex-grow flex flex-col justify-between py-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-bold uppercase leading-none mb-2">{item.name}</h3>
                      <p className="text-alloy text-xs font-mono uppercase tracking-widest mb-1">{item.code}</p>
                      <p className="text-lime text-sm font-bold uppercase">Size: {item.size}</p>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id, item.size)}
                      className="text-alloy hover:text-red-400 transition-colors p-2"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="flex justify-between items-end">
                    <div className="flex items-center gap-4 neo-inset rounded-lg p-1">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1, item.size)}
                        className="w-8 h-8 flex items-center justify-center text-alloy hover:text-graphite transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="font-mono font-bold w-4 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1, item.size)}
                        className="w-8 h-8 flex items-center justify-center text-alloy hover:text-graphite transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="text-xl font-bold font-mono">
                      {item.price}
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 space-y-6">
            <Card className="p-8 space-y-8">
              <h3 className="text-xl font-bold uppercase tracking-tight border-b border-steel/30 pb-4">
                Order Summary
              </h3>
              
              <div className="space-y-4 font-mono text-sm">
                <div className="flex justify-between text-alloy">
                  <span>Subtotal</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-alloy">
                  <span>Shipping</span>
                  <span className="text-lime">Calculated at next step</span>
                </div>
                <div className="flex justify-between text-alloy">
                  <span>Tax</span>
                  <span>$0.00</span>
                </div>
                <div className="pt-4 border-t border-steel/30 flex justify-between text-xl font-bold text-graphite">
                  <span>Total</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
              </div>

              <div className="space-y-4 pt-4">
                <Link to="/checkout" className="block">
                  <Button variant="primary" className="w-full py-4 text-lg">
                    Checkout <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Link to="/home" className="block text-center text-alloy hover:text-graphite transition-colors font-mono text-xs uppercase tracking-widest">
                  // Continue Shopping
                </Link>
              </div>
            </Card>

            <div className="neo-inset p-4 rounded-xl text-center">
              <p className="text-[10px] text-alloy uppercase tracking-[0.2em] leading-relaxed">
                Secure transaction // Encrypted system // Bold Star Protocol v2.4
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
