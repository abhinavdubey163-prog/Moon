import { useState, useMemo } from 'react';
import { MOCK_RESTAURANTS, MOCK_ORDERS } from './constants';
import { Restaurant, CartItem, MenuItem, Order } from './types';
import Navbar from './components/Navbar';
import CategoryList from './components/CategoryList';
import RestaurantCard from './components/RestaurantCard';
import MenuDetail from './components/MenuDetail';
import Cart from './components/Cart';
import BottomNav from './components/BottomNav';
import TrackingView from './components/TrackingView';
import OrderHistory from './components/OrderHistory';
import PromotionCarousel from './components/PromotionCarousel';
import { searchRestaurants } from './services/searchService';
import { motion, AnimatePresence } from 'motion/react';
import { Search, SlidersHorizontal, ChevronRight } from 'lucide-react';

export default function App() {
  const [selectedRestaurantId, setSelectedRestaurantId] = useState<string | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isTracking, setIsTracking] = useState(false);
  const [isOrderHistoryOpen, setIsOrderHistoryOpen] = useState(false);
  const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS);
  const [activeTab, setActiveTab] = useState<'delivery' | 'dining'>('delivery');
  const [shownRestaurants, setShownRestaurants] = useState<Restaurant[]>(MOCK_RESTAURANTS);
  const [favoriteRestaurantIds, setFavoriteRestaurantIds] = useState<Set<string>>(new Set());
  const [points, setPoints] = useState(0);
  const [filters, setFilters] = useState({ veg: false, vegan: false, gf: false });

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavoriteRestaurantIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const filteredRestaurants = useMemo(() => {
    let result = shownRestaurants;
    if (filters.veg) result = result.filter(r => r.menu.every(m => m.isVeg));
    // Assuming vegan/gf not explicitly in data, using categories as a proxy or just demonstrating structure for them if data existed
    // For now, only veg filter is fully supported by existing data 'isVeg' property
    return result;
  }, [shownRestaurants, filters]);

  const selectedRestaurant = useMemo(() => 
    MOCK_RESTAURANTS.find(r => r.id === selectedRestaurantId),
    [selectedRestaurantId]
  );

  const cartCounts = useMemo(() => {
    const counts: { [key: string]: number } = {};
    cartItems.forEach(item => {
      counts[item.id] = (counts[item.id] || 0) + item.quantity;
    });
    return counts;
  }, [cartItems]);

  const handleAddToCart = (item: MenuItem) => {
    if (!selectedRestaurantId) return;
    
    setCartItems(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1, restaurantId: selectedRestaurantId }];
    });
  };

  const handleRemoveFromCart = (id: string) => {
    setCartItems(prev => prev.filter(i => i.id !== id));
  };

  const handleSearch = async (query: string) => {
    if (!query) {
      setShownRestaurants(MOCK_RESTAURANTS);
      return;
    }
    const filteredIds = await searchRestaurants(query);
    setShownRestaurants(MOCK_RESTAURANTS.filter(r => filteredIds.includes(r.id)));
  };

  const handleCheckout = (instructions: string) => {
    const total = cartItems.reduce((acc, i) => acc + i.price * i.quantity, 0);
    setPoints(prev => prev + Math.floor(total));
    setOrders(prev => [{
      id: `ord_${Date.now()}`,
      date: new Date().toISOString(),
      restaurantName: MOCK_RESTAURANTS.find(r => r.id === cartItems[0].restaurantId)?.name || 'Unknown',
      items: cartItems,
      total,
      status: 'confirmed',
      statusHistory: [{ status: 'confirmed', timestamp: new Date().toISOString() }],
      deliveryInstructions: instructions
    }, ...prev]);
    setCartItems([]);
    setIsCartOpen(false);
    setIsTracking(true);
  };

  const handleReorder = (items: CartItem[]) => {
    setCartItems(prev => {
      const newCart = [...prev];
      items.forEach(item => {
        const existing = newCart.find(i => i.id === item.id);
        if (existing) {
          existing.quantity += item.quantity;
        } else {
          newCart.push({ ...item });
        }
      });
      return newCart;
    });
    setIsOrderHistoryOpen(false);
    setIsCartOpen(true);
  };

  return (
    <div className="min-h-screen pb-24 sm:pb-0">
      <Navbar 
        cartCount={cartItems.reduce((acc, i) => acc + i.quantity, 0)} 
        points={points}
        onOpenCart={() => setIsCartOpen(true)} 
        onSearch={handleSearch}
      />

      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Upper Menu Tabs */}
        <div className="flex items-center gap-8 mb-10 border-b border-white/5">
          <button 
            onClick={() => setActiveTab('delivery')}
            className={`pb-4 text-sm font-black uppercase tracking-widest transition-all relative ${activeTab === 'delivery' ? 'text-lunar-accent' : 'text-white/40'}`}
          >
            Delivery
            {activeTab === 'delivery' && <motion.div layoutId="underline" className="absolute bottom-0 left-0 right-0 h-1 bg-lunar-accent rounded-full" />}
          </button>
          <button 
            onClick={() => setActiveTab('dining')}
            className={`pb-4 text-sm font-black uppercase tracking-widest transition-all relative ${activeTab === 'dining' ? 'text-lunar-accent' : 'text-white/40'}`}
          >
            Dining Out
            {activeTab === 'dining' && <motion.div layoutId="underline" className="absolute bottom-0 left-0 right-0 h-1 bg-lunar-accent rounded-full" />}
          </button>
          <button 
            onClick={() => setActiveTab('favorites')}
            className={`pb-4 text-sm font-black uppercase tracking-widest transition-all relative ${activeTab === 'favorites' ? 'text-lunar-accent' : 'text-white/40'}`}
          >
            Favorites
            {activeTab === 'favorites' && <motion.div layoutId="underline" className="absolute bottom-0 left-0 right-0 h-1 bg-lunar-accent rounded-full" />}
          </button>
        </div>

        <PromotionCarousel />

        {/* Categories */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-display font-black tracking-tight italic opacity-60">EXPLORE LUNAR CUISINES</h2>
            <div className="flex gap-2">
              {(['veg', 'vegan', 'gf'] as const).map(f => (
                <button
                  key={f}
                  onClick={() => setFilters(prev => ({ ...prev, [f]: !prev[f] }))}
                  className={`px-4 py-2 rounded-full text-xs font-bold uppercase ${filters[f] ? 'bg-lunar-accent text-black' : 'glass'}`}
                >
                  {f === 'veg' ? 'Vegetarian' : f === 'vegan' ? 'Vegan' : 'Gluten-Free'}
                </button>
              ))}
            </div>
          </div>
          <CategoryList />
        </section>

        {/* Top Brands */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-8">
             <h2 className="text-3xl font-display font-black tracking-tighter text-white">TOP BRANDS FOR YOU</h2>
             <div className="flex gap-2">
                <button className="p-2 glass rounded-full opacity-50"><SlidersHorizontal size={18} /></button>
             </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            { (activeTab === 'favorites' ? filteredRestaurants.filter(r => favoriteRestaurantIds.has(r.id)) : filteredRestaurants).map((restaurant) => (
              <RestaurantCard 
                key={restaurant.id} 
                restaurant={restaurant} 
                onClick={(id) => setSelectedRestaurantId(id)}
                isFavorite={favoriteRestaurantIds.has(restaurant.id)}
                onToggleFavorite={(e) => toggleFavorite(restaurant.id, e)}
              />
            ))}
          </div>
        </section>

        {/* Collection Section */}
        <section className="mb-16 glass rounded-[40px] p-8 sm:p-12 overflow-hidden relative group cursor-pointer">
           <div className="relative z-10 max-w-lg">
             <h3 className="text-4xl sm:text-6xl font-display font-black tracking-tighter text-white mb-4 italic leading-none">
               STARRY NIGHT <br /><span className="text-lunar-accent">COLLECTIONS</span>
             </h3>
             <p className="text-white/60 mb-8 text-lg font-medium leading-relaxed">
               Handpicked restaurants for that perfect late-night lunar craving. Discover hidden gems in your sector.
             </p>
             <button className="glass px-8 py-4 rounded-full font-black uppercase tracking-[0.2em] text-xs hover:bg-white hover:text-black transition-all">
               Explore Now
             </button>
           </div>
           <div className="absolute right-[-10%] bottom-[-20%] w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] bg-lunar-accent opacity-20 blur-[120px] rounded-full group-hover:opacity-40 transition-opacity" />
           <div className="absolute right-10 top-1/2 -translate-y-1/2 opacity-10 pointer-events-none group-hover:scale-110 transition-transform">
             <Search size={220} strokeWidth={4} />
           </div>
        </section>
      </main>

      {/* Overlays */}
      <AnimatePresence>
        {selectedRestaurant && (
          <MenuDetail 
            restaurant={selectedRestaurant} 
            onBack={() => setSelectedRestaurantId(null)}
            onAddToCart={handleAddToCart}
            cartItems={cartCounts}
          />
        )}
      </AnimatePresence>

      <Cart 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cartItems}
        onRemove={handleRemoveFromCart}
        onCheckout={handleCheckout}
      />

      <OrderHistory
        isOpen={isOrderHistoryOpen}
        onClose={() => setIsOrderHistoryOpen(false)}
        orders={orders}
        onReorder={handleReorder}
      />

      <AnimatePresence>
        {isTracking && (
          <TrackingView onDismiss={() => setIsTracking(false)} />
        )}
      </AnimatePresence>

      <BottomNav onOpenOrders={() => setIsOrderHistoryOpen(true)} />
    </div>
  );
}

