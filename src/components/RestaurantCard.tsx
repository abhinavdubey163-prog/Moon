import { Star, Clock, Heart } from 'lucide-react';
import { Restaurant } from '../types';
import { motion } from 'motion/react';

interface RestaurantCardProps {
  restaurant: Restaurant;
  onClick: (id: string) => void;
  isFavorite: boolean;
  onToggleFavorite: (e: React.MouseEvent) => void;
}

export default function RestaurantCard({ restaurant, onClick, isFavorite, onToggleFavorite }: RestaurantCardProps) {
  return (
    <motion.div 
      whileHover={{ y: -8 }}
      onClick={() => onClick(restaurant.id)}
      className="group cursor-pointer bg-lunar-900 rounded-3xl overflow-hidden border border-white/5 transition-all hover:border-white/20 shadow-2xl"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img 
          src={restaurant.image} 
          alt={restaurant.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-lunar-950 via-transparent to-transparent opacity-80" />
        
        { (restaurant.isPromoted || restaurant.offer) && (
          <div className="flex gap-2 absolute top-4 left-4">
            {restaurant.isPromoted && (
              <div className="glass px-3 py-1 rounded-full text-[10px] font-bold tracking-widest text-white/80 uppercase">
                Promoted
              </div>
            )}
            {restaurant.offer && (
              <div className="glass px-3 py-1 rounded-full text-[10px] font-bold tracking-widest text-lunar-accent uppercase border-lunar-accent/50">
                {restaurant.offer}
              </div>
            )}
          </div>
        )}
        
        <button 
          onClick={onToggleFavorite}
          className={`absolute top-4 right-4 p-2 bg-black/40 backdrop-blur-md rounded-full transition-colors ${isFavorite ? 'text-red-500' : 'text-white/60 hover:text-red-500'}`}
        >
          <Heart size={18} className={isFavorite ? 'fill-red-500' : ''} />
        </button>

        <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
          <div className="glass px-3 py-1.5 rounded-2xl flex items-center gap-1">
            <Star size={14} className="fill-lunar-accent text-lunar-accent" />
            <span className="text-sm font-bold">{restaurant.rating}</span>
          </div>
          <div className="text-xs font-medium text-white/80 glass px-3 py-1.5 rounded-2xl">
            {restaurant.deliveryTime}
          </div>
        </div>
      </div>
      
      <div className="p-5">
        <h3 className="text-lg font-display font-black tracking-tight text-white mb-1">
          {restaurant.name}
        </h3>
        <p className="text-sm text-white/50 mb-3 truncate">
          {restaurant.cuisine.join(', ')}
        </p>
        <div className="flex items-center justify-between pt-4 border-t border-white/5 text-[10px] font-bold tracking-widest uppercase text-white/40">
          <span>Cost For Two: {restaurant.costForTwo}</span>
          <span>Free Delivery</span>
        </div>
      </div>
    </motion.div>
  );
}
