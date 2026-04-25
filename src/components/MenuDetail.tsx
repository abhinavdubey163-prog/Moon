import { ArrowLeft, Star, Clock, Plus, Minus, Info } from 'lucide-react';
import { Restaurant, MenuItem } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface MenuDetailProps {
  restaurant: Restaurant;
  onBack: () => void;
  onAddToCart: (item: MenuItem) => void;
  cartItems: { [key: string]: number };
}

export default function MenuDetail({ restaurant, onBack, onAddToCart, cartItems }: MenuDetailProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 100 }}
      className="fixed inset-0 z-[60] bg-lunar-950 overflow-y-auto"
    >
      {/* Header Image */}
      <div className="relative h-72 sm:h-96 w-full">
        <img 
          src={restaurant.image} 
          alt={restaurant.name} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-lunar-950 via-lunar-950/40 to-transparent" />
        
        <button 
          onClick={onBack}
          className="absolute top-6 left-6 p-3 glass rounded-full text-white hover:bg-white/20 transition-all active:scale-95"
        >
          <ArrowLeft size={24} />
        </button>

        <div className="absolute bottom-8 left-0 right-0 px-6 max-w-7xl mx-auto">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
               <div className="bg-lunar-accent text-lunar-950 text-[10px] font-black px-2 py-0.5 rounded tracking-tighter">PREMIUM</div>
               <div className="text-white/60 text-xs font-bold tracking-widest uppercase">{restaurant.cuisine.join(' • ')}</div>
            </div>
            <h1 className="text-4xl sm:text-6xl font-display font-black tracking-tighter text-white">
              {restaurant.name}
            </h1>
            <div className="flex items-center gap-6 mt-4">
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-1">Rating</span>
                <div className="flex items-center gap-2">
                  <Star size={16} className="fill-lunar-accent text-lunar-accent" />
                  <span className="text-xl font-black text-white">{restaurant.rating}</span>
                </div>
              </div>
              <div className="w-px h-10 bg-white/10" />
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-1">Delivery</span>
                <span className="text-xl font-black text-white">{restaurant.deliveryTime}</span>
              </div>
              <div className="w-px h-10 bg-white/10" />
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-1">Cost For Two</span>
                <span className="text-xl font-black text-white">{restaurant.costForTwo}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Categories */}
      <div className="max-w-4xl mx-auto px-6 py-12">
        {restaurant.categories.map((category) => {
          const items = restaurant.menu.filter(i => i.category === category);
          if (items.length === 0) return null;
          
          return (
            <section key={category} className="mb-12">
              <h2 className="text-2xl font-display font-black tracking-tighter text-white mb-8 flex items-center justify-between">
                <span>{category}</span>
                <span className="w-12 h-0.5 bg-lunar-accent/30" />
              </h2>
              
              <div className="space-y-6">
                {items.map((item) => (
                  <div 
                    key={item.id}
                    className="flex justify-between gap-6 p-6 rounded-3xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <div className={`w-4 h-4 border-2 ${item.isVeg ? 'border-green-500' : 'border-red-500'} flex items-center justify-center`}>
                          <div className={`w-1.5 h-1.5 rounded-full ${item.isVeg ? 'bg-green-500' : 'bg-red-500'}`} />
                        </div>
                        {item.rating && (
                          <div className="text-lunar-accent text-[10px] font-bold flex items-center gap-1">
                            <Star size={10} className="fill-current" />
                            <span>{item.rating}</span>
                          </div>
                        )}
                      </div>
                      <h3 className="text-lg font-bold text-white mb-1">{item.name}</h3>
                      <p className="text-xl font-black text-lunar-accent mb-2">₹{item.price}</p>
                      <p className="text-sm text-white/50 line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    
                    <div className="relative w-32 h-32 flex-shrink-0">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-full h-full object-cover rounded-2xl"
                      />
                      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-28">
                        {cartItems[item.id] ? (
                          <div className="bg-lunar-accent rounded-full flex items-center justify-between p-1 shadow-xl">
                            <button className="p-1 hover:bg-black/10 rounded-full transition-colors text-lunar-950">
                              <Minus size={16} strokeWidth={3} />
                            </button>
                            <span className="text-sm font-black text-lunar-950">{cartItems[item.id]}</span>
                            <button 
                              onClick={() => onAddToCart(item)}
                              className="p-1 hover:bg-black/10 rounded-full transition-colors text-lunar-950"
                            >
                              <Plus size={16} strokeWidth={3} />
                            </button>
                          </div>
                        ) : (
                          <button 
                            onClick={() => onAddToCart(item)}
                            className="w-full bg-white text-lunar-950 py-2 rounded-xl text-xs font-black uppercase tracking-widest border-2 border-white hover:bg-lunar-accent hover:border-lunar-accent transition-all shadow-xl active:scale-95"
                          >
                            Add
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </motion.div>
  );
}
