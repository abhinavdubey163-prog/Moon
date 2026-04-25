import { motion } from 'motion/react';
import { useState, useEffect } from 'react';
import { MapPin, Clock, Package } from 'lucide-react';

interface TrackingViewProps {
  onDismiss: () => void;
}

export default function TrackingView({ onDismiss }: TrackingViewProps) {
  const [status, setStatus] = useState<'preparing' | 'picked_up' | 'out_for_delivery' | 'delivered'>('preparing');
  const [riderPos, setRiderPos] = useState({ x: 20, y: 80 });
  const [eta, setEta] = useState(25);
  const [lastNotifiedStatus, setLastNotifiedStatus] = useState<string | null>(null);

  useEffect(() => {
    if (Notification.permission === 'default') {
      Notification.requestPermission();
    }
  }, []);

  const sendNotification = (title: string, body: string) => {
    if (Notification.permission === 'granted') {
      new Notification(title, { body });
    }
  };

  useEffect(() => {
    if (status === lastNotifiedStatus) return;

    let title = "";
    let body = "";

    if (status === 'preparing') { title = "Order Status"; body = "Order confirmed"; }
    else if (status === 'out_for_delivery') { title = "Order Status"; body = "Out for delivery"; }
    else if (status === 'delivered') { title = "Order Status"; body = "Delivered"; }

    if (title) {
        sendNotification(title, body);
        setLastNotifiedStatus(status);
    }
  }, [status, lastNotifiedStatus]);

  useEffect(() => {
    const timer = setInterval(() => {
      setStatus(prev => {
        if (prev === 'preparing') return 'picked_up';
        if (prev === 'picked_up') return 'out_for_delivery';
        if (prev === 'out_for_delivery') return 'delivered';
        return prev;
      });
      setEta(prev => Math.max(0, prev - 5));
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (status === 'picked_up') setRiderPos({ x: 40, y: 60 });
    if (status === 'out_for_delivery') setRiderPos({ x: 80, y: 30 });
  }, [status]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 100 }}
      className="fixed inset-0 bg-lunar-950 z-[90] p-6 flex flex-col"
    >
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-display font-black text-white italic">ORDER TRACKING</h2>
        <button onClick={onDismiss} className="text-white/50 hover:text-white">CLOSE</button>
      </div>

      <div className="flex-1 bg-white/5 rounded-[40px] relative overflow-hidden mb-6 flex items-center justify-center">
        {/* Simplified "Map" */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        
        <motion.div 
          animate={{ x: riderPos.x * 2, y: riderPos.y * 2 }}
          className="w-12 h-12 bg-lunar-accent rounded-full flex items-center justify-center shadow-lg shadow-lunar-accent/50 z-10"
        >
          🛵
        </motion.div>
        
        <div className="absolute top-[20%] left-[20%] text-white/50">Restuarant</div>
        <div className="absolute bottom-[20%] right-[20%] text-white/50">Your Location</div>
      </div>

      <div className="glass rounded-[40px] p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
             <Package className="text-lunar-accent" />
             <span className="font-bold uppercase tracking-widest">{status.replace('_', ' ')}</span>
          </div>
          <div className="flex items-center gap-2 text-lunar-accent font-black">
            <Clock size={18} />
            {eta} MIN ETA
          </div>
        </div>
        <div className="h-2 bg-white/5 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-lunar-accent"
            initial={{ width: '0%' }}
            animate={{ width: status === 'preparing' ? '25%' : status === 'picked_up' ? '50%' : status === 'out_for_delivery' ? '75%' : '100%' }}
          />
        </div>
      </div>
    </motion.div>
  );
}
