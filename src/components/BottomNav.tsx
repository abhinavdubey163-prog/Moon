import { Home, Compass, ClipboardList, User } from 'lucide-react';

interface BottomNavProps {
  onOpenOrders: () => void;
}

export default function BottomNav({ onOpenOrders }: BottomNavProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 sm:hidden glass translate-y-[-1px] z-50">
      <div className="flex items-center justify-around py-3 px-4">
        <button className="flex flex-col items-center gap-1 text-lunar-accent">
          <Home size={20} />
          <span className="text-[10px] font-bold uppercase tracking-tighter">Home</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-white/40 hover:text-lunar-accent transition-colors">
          <Compass size={20} />
          <span className="text-[10px] font-bold uppercase tracking-tighter">Dining</span>
        </button>
        <button onClick={onOpenOrders} className="flex flex-col items-center gap-1 text-white/40 hover:text-lunar-accent transition-colors">
          <ClipboardList size={20} />
          <span className="text-[10px] font-bold uppercase tracking-tighter">Orders</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-white/40 hover:text-lunar-accent transition-colors">
          <User size={20} />
          <span className="text-[10px] font-bold uppercase tracking-tighter">Profile</span>
        </button>
      </div>
    </div>
  );
}
