import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  isDarkTheme: boolean;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  isDarkTheme,
}) => {
  const [isOrdered, setIsOrdered] = useState(false);

  const subtotal = cartItems.reduce((sum, item) => sum + item.dish.price * item.quantity, 0);
  const taxAndService = subtotal * 0.15;
  const grandTotal = subtotal + taxAndService;

  const handleCheckout = () => {
    setIsOrdered(true);
    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.5 },
      colors: ['#d4af37', '#fce080', '#ffffff'],
    });

    setTimeout(() => {
      onClearCart();
      setIsOrdered(false);
      onClose();
    }, 3000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex justify-end">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm"
        />

        {/* Drawer Window */}
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className={`relative z-10 w-full max-w-md h-full flex flex-col justify-between p-6 shadow-2xl border-l ${
            isDarkTheme
              ? 'bg-[#12141d] border-[#d4af37]/30 text-white'
              : 'bg-[#faf8f5] border-[#b48c28]/30 text-black'
          }`}
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#d4af37]" />
              <h2 className="font-serif text-2xl font-bold">Your Order Bag</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full border border-slate-700 hover:border-[#d4af37] text-slate-300"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto py-4 space-y-4 no-scrollbar">
            {!isOrdered ? (
              cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center text-slate-400 gap-3">
                  <ShoppingBag className="w-12 h-12 text-slate-600" />
                  <p className="font-serif text-lg">Your bag is currently empty.</p>
                  <p className="text-xs">Explore our menu and add artisanal creations.</p>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div
                    key={item.dish.id}
                    className="p-3.5 rounded-2xl bg-black/30 border border-white/10 flex items-center gap-3"
                  >
                    <img
                      src={item.dish.image}
                      alt={item.dish.name}
                      className="w-16 h-16 object-cover rounded-xl border border-[#d4af37]/40"
                    />
                    <div className="flex-1">
                      <p className="font-serif font-bold text-sm leading-tight">{item.dish.name}</p>
                      <p className="text-xs text-[#d4af37] font-bold mt-0.5">${item.dish.price}</p>
                      <div className="flex items-center gap-3 mt-2">
                        <button
                          onClick={() => onUpdateQuantity(item.dish.id, -1)}
                          className="p-1 rounded-md bg-white/10 hover:bg-white/20 text-xs"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.dish.id, 1)}
                          className="p-1 rounded-md bg-white/10 hover:bg-white/20 text-xs"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                    <button
                      onClick={() => onRemoveItem(item.dish.id)}
                      className="p-2 text-slate-400 hover:text-red-400"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )
            ) : (
              /* Success Animation */
              <div className="h-full flex flex-col items-center justify-center text-center gap-4 text-[#d4af37]">
                <CheckCircle2 className="w-16 h-16 animate-bounce" />
                <h3 className="font-serif text-2xl font-bold text-white">Order Transmitted to Kitchen!</h3>
                <p className="text-xs text-slate-300">Chef Jean-Luc is preparing your selection with utmost care.</p>
              </div>
            )}
          </div>

          {/* Footer Summary */}
          {cartItems.length > 0 && !isOrdered && (
            <div className="border-t border-white/10 pt-4 space-y-3">
              <div className="flex justify-between text-xs text-slate-400">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-xs text-slate-400">
                <span>Sommelier & Service Charge (15%)</span>
                <span>${taxAndService.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-base font-bold text-white border-t border-white/10 pt-2">
                <span>Grand Total</span>
                <span className="text-[#d4af37] font-serif">${grandTotal.toFixed(2)}</span>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full py-4 rounded-full bg-gradient-to-r from-[#d4af37] via-[#fce080] to-[#b48c28] text-[#0b0c10] font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-xl hover:scale-102 active:scale-98 transition-all"
              >
                <span>Complete Order (${grandTotal.toFixed(2)})</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
