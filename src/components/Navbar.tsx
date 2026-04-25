import { Search, ShoppingCart, User, Moon as MoonIcon, MapPin } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  points: number;
  onOpenCart: () => void;
  onSearch: (query: string) => void;
}

export default function Navbar({ cartCount, points, onOpenCart, onSearch }: NavbarProps) {
  return (
    <nav className="sticky top-0 z-50 glass">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2 flex-shrink-0 cursor-pointer">
          <div className="w-10 h-10 bg-lunar-accent rounded-full flex items-center justify-center text-lunar-950">
            <MoonIcon size={24} fill="currentColor" />
          </div>
          <span className="text-2xl font-display font-black tracking-tight text-white hidden sm:block">
            MOON
          </span>
        </div>

        {/* Points - New section */}
        <div className="hidden md:flex items-center gap-2 text-sm text-lunar-accent font-black mr-4 uppercase tracking-wider">
           {points} PTS
        </div>

        {/* Search */}
        <div className="flex-1 max-w-2xl relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-lunar-accent transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="Search for 'Moonlight Pizza' or 'Sushi'..." 
            className="w-full bg-white/5 border border-white/10 rounded-full py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-lunar-accent/50 transition-all font-sans"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                onSearch(e.currentTarget.value);
              }
            }}
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4 flex-shrink-0">
          <button 
            onClick={onOpenCart}
            className="relative p-2.5 bg-white/5 rounded-full hover:bg-white/10 transition-colors"
          >
            <ShoppingCart size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-lunar-accent text-lunar-950 text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center animate-pulse">
                {cartCount}
              </span>
            )}
          </button>
          <button className="hidden sm:flex p-2.5 bg-white/5 rounded-full hover:bg-white/10 transition-colors">
            <User size={20} />
          </button>
        </div>
      </div>
    </nav>
  );
}
