import { X, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { CartItem } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemove: (id: string) => void;
  onCheckout: (instructions: string) => void;
}

export default function Cart({ isOpen, onClose, items, onRemove, onCheckout }: CartProps) {
  const [instructions, setInstructions] = useState('');
  const subtotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const deliveryFee = subtotal > 0 ? 5.99 : 0;
  const total = subtotal + deliveryFee;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[70]"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full sm:w-[450px] bg-lunar-950 z-[80] shadow-2xl flex flex-col"
          >
            <div className="p-6 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShoppingBag className="text-lunar-accent" />
                <h2 className="text-2xl font-display font-black tracking-tight text-white uppercase italic">
                  Your Cravings
                </h2>
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-white/5 rounded-full text-white/50 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center px-12">
                  <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center text-4xl mb-6 grayscale opacity-50">
                    🍱
                  </div>
                  <h3 className="text-xl font-display font-bold text-white mb-2">Orbit is empty</h3>
                  <p className="text-sm text-white/40 leading-relaxed">
                    Looks like your moon base needs some refueling. Start adding items to your cart!
                  </p>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="flex gap-4 group">
                    <div className="w-20 h-20 bg-white/5 rounded-2xl overflow-hidden flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 py-1">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-bold text-white leading-tight">{item.name}</h4>
                        <button 
                          onClick={() => onRemove(item.id)}
                          className="text-white/20 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center gap-3 bg-white/5 px-2 py-1 rounded-lg">
                          <span className="text-xs font-bold text-white/40">x{item.quantity}</span>
                        </div>
                        <span className="font-black text-lunar-accent">₹{(item.price * item.quantity).toFixed(0)}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="p-8 glass m-6 rounded-[40px] space-y-6">
                <div className="space-y-3">
                  <textarea
                    value={instructions}
                    onChange={(e) => setInstructions(e.target.value)}
                    placeholder="Delivery instructions (e.g., leave at front door)..."
                    className="w-full bg-white/5 border border-white/10 rounded-2xl p-3 text-sm text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-lunar-accent/50 transition-all font-sans"
                    rows={2}
                  />
                  <div className="flex justify-between text-sm">
                    <span className="text-white/40 font-medium lowercase tracking-widest">Subtotal</span>
                    <span className="text-white font-bold">₹{subtotal.toFixed(0)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-white/40 font-medium lowercase tracking-widest">Delivery Fee</span>
                    <span className="text-white font-bold">₹{deliveryFee.toFixed(0)}</span>
                  </div>
                  <div className="pt-3 border-t border-white/10 flex justify-between">
                    <span className="text-lg font-display font-black text-white italic">Total Charge</span>
                    <span className="text-2xl font-black text-lunar-accent">₹{total.toFixed(0)}</span>
                  </div>
                </div>

                <button 
                  onClick={() => onCheckout(instructions)}
                  className="w-full bg-lunar-accent text-lunar-950 py-5 rounded-[24px] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-lunar-accent/20"
                >
                  Secure Checkout
                  <ArrowRight size={20} />
                </button>
              </div>
            )
            }
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
