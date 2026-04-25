import { motion, AnimatePresence } from 'motion/react';
import { Order, CartItem } from '../types';
import { Package, X, RotateCcw } from 'lucide-react';

interface OrderHistoryProps {
  isOpen: boolean;
  onClose: () => void;
  orders: Order[];
  onReorder: (items: CartItem[]) => void;
}

export default function OrderHistory({ isOpen, onClose, orders, onReorder }: OrderHistoryProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, x: '100%' }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: '100%' }}
          className="fixed inset-0 z-[100] bg-lunar-950 p-6 flex flex-col"
        >
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-display font-black text-white italic">ORDER HISTORY</h2>
            <button onClick={onClose} className="p-2 glass rounded-full hover:bg-white/10 transition-colors">
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto space-y-4">
            {orders.length === 0 ? (
              <div className="text-center py-20 text-white/40">No past orders found.</div>
            ) : (
              orders.map(order => (
                <div key={order.id} className="glass p-6 rounded-[32px] space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-lg">{order.restaurantName}</h4>
                      <p className="text-sm text-white/50">{order.date}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-black uppercase ${
                      order.status === 'delivered' ? 'bg-green-500/20 text-green-400' : 
                      order.status === 'out_for_delivery' ? 'bg-blue-500/20 text-blue-400' :
                      order.status === 'preparing' ? 'bg-yellow-500/20 text-yellow-400' :
                      order.status === 'confirmed' ? 'bg-purple-500/20 text-purple-400' :
                      'bg-red-500/20 text-red-400'
                    }`}>
                      {order.status.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                    </span>
                  </div>
                  <div className="text-sm space-y-1 mb-4">
                    {order.statusHistory?.map((h, i) => (
                      <div key={i} className="text-xs text-white/60">
                         <span className="font-bold text-lunar-accent">{h.status.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}</span>: {h.timestamp.replace('T', ' ').slice(0, 16)}
                      </div>
                    ))}
                  </div>
                  <div className="text-sm">
                    {order.items.map(item => (
                      <div key={item.id} className="flex justify-between text-white/70">
                        <span>{item.quantity}x {item.name}</span>
                        <span>${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-white/10 pt-4 flex justify-between items-center font-black">
                    <button 
                      onClick={() => onReorder(order.items)}
                      className="flex items-center gap-2 text-lunar-accent text-xs uppercase tracking-widest font-black"
                    >
                      <RotateCcw size={14} /> Reorder
                    </button>
                    <span className="text-lunar-accent">${order.total.toFixed(2)}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
