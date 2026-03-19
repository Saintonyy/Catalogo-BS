import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

export function Checkout() {
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const { cart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const shippingCost = 15.00;
  const total = cartTotal + shippingCost;

  const handleAuthorize = () => {
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setStep(3);
      clearCart();
    }, 2500);
  };

  if (cart.length === 0 && step !== 3) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
        <h2 className="text-2xl font-bold uppercase tracking-tight">No items to checkout</h2>
        <Button variant="primary" onClick={() => navigate('/home')}>Return to Shop</Button>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-5xl mx-auto space-y-12"
    >
      <div className="border-b border-steel/50 pb-8">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tighter uppercase mb-4 flex items-center gap-4">
          <span className="text-lime font-mono">*</span>
          Secure Checkout
        </h1>
        <div className="flex items-center gap-4 font-mono text-sm text-alloy">
          <span className={step >= 1 ? 'text-graphite font-bold' : ''}>01. SHIPPING</span>
          <span>//</span>
          <span className={step >= 2 ? 'text-graphite font-bold' : ''}>02. PAYMENT</span>
          <span>//</span>
          <span className={step >= 3 ? 'text-graphite font-bold' : ''}>03. CONFIRMATION</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          {step === 1 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <h2 className="text-2xl font-bold uppercase tracking-tight">Shipping Information</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-xs font-mono text-alloy mb-2 uppercase">First Name</label>
                  <input type="text" className="w-full neo-inset rounded-lg px-4 py-3 bg-cloud border-none focus:ring-2 focus:ring-lime outline-none" placeholder="JANE" />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-xs font-mono text-alloy mb-2 uppercase">Last Name</label>
                  <input type="text" className="w-full neo-inset rounded-lg px-4 py-3 bg-cloud border-none focus:ring-2 focus:ring-lime outline-none" placeholder="DOE" />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-mono text-alloy mb-2 uppercase">Address</label>
                  <input type="text" className="w-full neo-inset rounded-lg px-4 py-3 bg-cloud border-none focus:ring-2 focus:ring-lime outline-none" placeholder="123 SECTOR 4" />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-xs font-mono text-alloy mb-2 uppercase">City</label>
                  <input type="text" className="w-full neo-inset rounded-lg px-4 py-3 bg-cloud border-none focus:ring-2 focus:ring-lime outline-none" placeholder="NEO TOKYO" />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-xs font-mono text-alloy mb-2 uppercase">Postal Code</label>
                  <input type="text" className="w-full neo-inset rounded-lg px-4 py-3 bg-cloud border-none focus:ring-2 focus:ring-lime outline-none" placeholder="100-0001" />
                </div>
              </div>
              <div className="flex gap-4 mt-4">
                <Button variant="ghost" size="lg" onClick={() => navigate('/cart')}>
                  Back to Cart
                </Button>
                <Button variant="primary" size="lg" className="flex-1" onClick={() => setStep(2)}>
                  Continue to Payment
                </Button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <h2 className="text-2xl font-bold uppercase tracking-tight">Payment Method</h2>
              <div className="space-y-4">
                <label className="flex items-center gap-4 p-4 neo-surface rounded-xl cursor-pointer border border-lime">
                  <input type="radio" name="payment" defaultChecked className="accent-lime w-4 h-4" />
                  <span className="font-bold uppercase">Credit Card</span>
                </label>
                <label className="flex items-center gap-4 p-4 neo-surface rounded-xl cursor-pointer border border-transparent">
                  <input type="radio" name="payment" className="accent-lime w-4 h-4" />
                  <span className="font-bold uppercase">Crypto Wallet</span>
                </label>
              </div>
              
              <div className="space-y-4 mt-8">
                <div className="col-span-2">
                  <label className="block text-xs font-mono text-alloy mb-2 uppercase">Card Number</label>
                  <input type="text" className="w-full neo-inset rounded-lg px-4 py-3 bg-cloud border-none focus:ring-2 focus:ring-lime outline-none" placeholder="0000 0000 0000 0000" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono text-alloy mb-2 uppercase">Expiry</label>
                    <input type="text" className="w-full neo-inset rounded-lg px-4 py-3 bg-cloud border-none focus:ring-2 focus:ring-lime outline-none" placeholder="MM/YY" />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-alloy mb-2 uppercase">CVC</label>
                    <input type="text" className="w-full neo-inset rounded-lg px-4 py-3 bg-cloud border-none focus:ring-2 focus:ring-lime outline-none" placeholder="123" />
                  </div>
                </div>
              </div>

              {isProcessing && (
                <motion.div 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  className="p-4 neo-inset rounded-xl border border-lime/30 flex items-center justify-center gap-3"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-5 h-5 border-2 border-lime border-t-transparent rounded-full"
                  />
                  <span className="font-mono text-xs uppercase tracking-widest text-lime">
                    [ SYSTEM: AUTHORIZING_TRANSACTION... ]
                  </span>
                </motion.div>
              )}

              <div className="flex gap-4 mt-8">
                <Button variant="ghost" size="lg" onClick={() => setStep(1)}>Back</Button>
                <Button 
                  variant="primary" 
                  size="lg" 
                  className="flex-1" 
                  onClick={handleAuthorize}
                  disabled={isProcessing}
                >
                  {isProcessing ? (
                    <span className="flex items-center gap-2">
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        className="w-4 h-4 border-2 border-lime border-t-transparent rounded-full"
                      />
                      AUTHORIZING...
                    </span>
                  ) : (
                    "Authorize Payment"
                  )}
                </Button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} 
              animate={{ opacity: 1, scale: 1 }} 
              className="space-y-8 text-center py-16 neo-surface rounded-3xl border border-lime/20"
            >
              <div className="relative inline-block">
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", damping: 12 }}
                  className="text-lime font-mono text-8xl block"
                >
                  *
                </motion.span>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 border border-dashed border-lime/30 rounded-full -m-4"
                />
              </div>
              
              <div className="space-y-4">
                <h2 className="text-4xl font-bold uppercase tracking-tighter mb-2">Order Confirmed</h2>
                <div className="flex items-center justify-center gap-2 text-alloy font-mono text-sm">
                  <span>[ STATUS: SUCCESS ]</span>
                  <span>//</span>
                  <span>TX-ID: {Math.random().toString(36).substring(2, 10).toUpperCase()}</span>
                </div>
              </div>

              <p className="text-alloy mt-6 max-w-md mx-auto font-mono text-sm leading-relaxed uppercase">
                Your order has been received and is being processed by the system. 
                The Bold Star protocol has encrypted your transaction.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
                <Button variant="primary" size="lg" onClick={() => navigate('/home')}>
                  Return to Shop
                </Button>
                <Button variant="secondary" size="lg" onClick={() => navigate('/profile')}>
                  View Orders
                </Button>
              </div>
            </motion.div>
          )}
        </div>

        <div className="lg:col-span-1">
          <Card title="Order Summary" symbol="[S]" className="sticky top-24">
            <div className="space-y-6">
              <div className="max-h-[300px] overflow-y-auto space-y-4 pr-2 custom-scrollbar">
                {cart.map((item) => (
                  <div key={`${item.id}-${item.size}`} className="flex gap-4">
                    <div className="w-16 h-16 bg-steel/20 rounded-lg overflow-hidden shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover mix-blend-multiply" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold uppercase text-xs truncate">{item.name}</h4>
                      <p className="text-[10px] text-alloy font-mono mb-1">SIZE: {item.size} // QTY: {item.quantity}</p>
                      <p className="font-mono font-bold text-xs">{item.price}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="border-t border-steel/50 pt-4 space-y-2 text-sm font-mono">
                <div className="flex justify-between text-alloy text-xs">
                  <span>SUBTOTAL</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-alloy text-xs">
                  <span>SHIPPING</span>
                  <span>${shippingCost.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-bold text-graphite pt-2 border-t border-steel/20">
                  <span>TOTAL</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </motion.div>
  );
}
