import { Restaurant, Order } from './types';

export const CATEGORIES = [
  { id: '1', name: 'Pizza', icon: '🍕' },
  { id: '2', name: 'Sushi', icon: '🍣' },
  { id: '3', name: 'Burgers', icon: '🍔' },
  { id: '4', name: 'Indian', icon: '🍛' },
  { id: '5', name: 'Desserts', icon: '🍰' },
  { id: '6', name: 'Healthy', icon: '🥗' },
];

export const MOCK_PROMOTIONS = [
  { id: 'p1', title: 'Moonlight Special', offer: '20% OFF your first order', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=800&auto=format&fit=crop' },
  { id: 'p2', title: 'Sushi Night', offer: 'Buy 1 Get 1 Free', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=800&auto=format&fit=crop' },
];

export const MOCK_ORDERS: Order[] = [
  {
    id: 'ord_1',
    date: '2026-04-24 19:30',
    restaurantName: 'Lunar Crust Pizza',
    total: 3200,
    status: 'delivered',
    statusHistory: [
      { status: 'confirmed', timestamp: '2026-04-24 19:30' },
      { status: 'preparing', timestamp: '2026-04-24 19:35' },
      { status: 'out_for_delivery', timestamp: '2026-04-24 19:50' },
      { status: 'delivered', timestamp: '2026-04-24 20:05' },
    ],
    items: [
      { id: 'm1', name: 'Moonlight Margherita', price: 1400, image: '', description: '', isVeg: true, category: 'Best Sellers', quantity: 1, restaurantId: 'res_1' },
      { id: 'm2', name: 'Stardust Pepperoni', price: 1800, image: '', description: '', isVeg: false, category: 'New Hits', quantity: 1, restaurantId: 'res_1' }
    ]
  },
  {
    id: 'ord_2',
    date: '2026-04-25 04:45',
    restaurantName: 'Zenith Sushi Bar',
    total: 1900,
    status: 'out_for_delivery',
    statusHistory: [
      { status: 'confirmed', timestamp: '2026-04-25 04:45' },
      { status: 'preparing', timestamp: '2026-04-25 04:50' },
      { status: 'out_for_delivery', timestamp: '2026-04-25 05:00' },
    ],
    items: [
      { id: 'm3', name: 'Eclipse Dragon Roll', price: 1900, image: '', description: '', isVeg: false, category: 'Signature Rolls', quantity: 1, restaurantId: 'res_2' }
    ]
  }
];

export const MOCK_RESTAURANTS: Restaurant[] = [
  {
    id: 'res_1',
    name: 'Sonthiya Restaurant',
    cuisine: ['Indian', 'Thali', 'Authentic'],
    rating: 4.5,
    deliveryTime: '25-30 min',
    costForTwo: '₹600',
    image: 'https://images.unsplash.com/photo-1546833999-5955be0e167e?auto=format&fit=crop&q=80&w=800',
    isPromoted: true,
    offer: '15% OFF',
    categories: ['Thali', 'Snacks'],
    menu: [
      { id: 'm1', name: 'Special Thali', description: 'Assorted seasonal vegetables, dal, rice, and chapati.', price: 250, rating: 4.6, image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&q=80&w=400', isVeg: true, category: 'Thali' }
    ]
  },
  {
    id: 'res_2',
    name: 'Indian Coffee House',
    cuisine: ['Cafe', 'Breakfast', 'Indian'],
    rating: 4.3,
    deliveryTime: '20-25 min',
    costForTwo: '₹300',
    image: 'https://images.unsplash.com/photo-1559925393-8be08e16900f?auto=format&fit=crop&q=80&w=800',
    isPromoted: false,
    categories: ['Coffee', 'Snacks'],
    menu: [
      { id: 'm2', name: 'Cutlet', description: 'Classic vegetable cutlet.', price: 80, rating: 4.4, image: 'https://images.unsplash.com/photo-1626074353765-517a681e4c78?auto=format&fit=crop&q=80&w=400', isVeg: true, category: 'Snacks' }
    ]
  },
  {
    id: 'res_3',
    name: 'Pinch of Spice',
    cuisine: ['Multi-Cuisine', 'Indian', 'Chinese'],
    rating: 4.4,
    deliveryTime: '35-40 min',
    costForTwo: '₹1000',
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&q=80&w=800',
    isPromoted: false,
    categories: ['Main Course', 'Chinese'],
    menu: [
      { id: 'm3', name: 'Paneer Butter Masala', description: 'Creamy paneer in rich gravy.', price: 350, rating: 4.5, image: 'https://images.unsplash.com/photo-1567184109191-2bb47e6f6ee0?auto=format&fit=crop&q=80&w=400', isVeg: true, category: 'Main Course' }
    ]
  },
  {
    id: 'res_4',
    name: 'Clock Restaurant',
    cuisine: ['Indian', 'Vegetarian'],
    rating: 4.2,
    deliveryTime: '30 min',
    costForTwo: '₹500',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=800',
    isPromoted: false,
    categories: ['Standard'],
    menu: [
      { id: 'm4', name: 'Veg Biryani', description: 'Spiced vegetable rice.', price: 200, rating: 4.0, image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&q=80&w=400', isVeg: true, category: 'Standard' }
    ]
  },
  {
    id: 'res_5',
    name: 'Trio Restaurant',
    cuisine: ['Fine Dine', 'Continental'],
    rating: 4.6,
    deliveryTime: '45-50 min',
    costForTwo: '₹1500',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=800',
    isPromoted: true,
    offer: 'Get Dessert Free',
    categories: ['Continental'],
    menu: [
      { id: 'm5', name: 'Grilled Chicken', description: 'Herb marinated grilled chicken breast.', price: 550, rating: 4.7, image: 'https://images.unsplash.com/photo-1598182198871-d3f4ab4fd181?auto=format&fit=crop&q=80&w=400', isVeg: false, category: 'Continental' }
    ]
  },
  {
    id: 'res_6',
    name: 'Arihant Palace',
    cuisine: ['Pure Veg', 'North Indian'],
    rating: 4.5,
    deliveryTime: '35 min',
    costForTwo: '₹700',
    image: 'https://images.unsplash.com/photo-1606491956689-2ea86aad991a?auto=format&fit=crop&q=80&w=800',
    isPromoted: false,
    categories: ['Main Course'],
    menu: [
      { id: 'm6', name: 'Dal Tadka', description: 'Yellow lentils tempered with Indian spices.', price: 180, rating: 4.3, image: 'https://images.unsplash.com/photo-1546833999-5955be0e167e?auto=format&fit=crop&q=80&w=400', isVeg: true, category: 'Main Course' }
    ]
  },
  {
    id: 'res_7',
    name: 'Housie Fast Food',
    cuisine: ['Fast Food', 'Chinese'],
    rating: 4.1,
    deliveryTime: '20 min',
    costForTwo: '₹300',
    image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&q=80&w=800',
    isPromoted: false,
    categories: ['Fast Food'],
    menu: [
      { id: 'm7', name: 'Veg Manchurian', description: 'Crispy veg balls in tangy sauce.', price: 150, rating: 4.2, image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&q=80&w=400', isVeg: true, category: 'Fast Food' }
    ]
  },
  {
    id: 'res_8',
    name: 'Basant Fast Food',
    cuisine: ['Street Food', 'Snacks'],
    rating: 4.2,
    deliveryTime: '15-20 min',
    costForTwo: '₹200',
    image: 'https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?auto=format&fit=crop&q=80&w=800',
    isPromoted: false,
    categories: ['Snacks'],
    menu: [
      { id: 'm8', name: 'Aloo Tikki Burger', description: 'Spiced potato patty burger.', price: 90, rating: 4.1, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=400', isVeg: true, category: 'Snacks' }
    ]
  },
  {
    id: 'res_9',
    name: 'Ramada Jabalpur Dining',
    cuisine: ['Fine Dine', 'Multi-Cuisine'],
    rating: 4.7,
    deliveryTime: '55 min',
    costForTwo: '₹2000',
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800',
    isPromoted: true,
    offer: 'Free Delivery',
    categories: ['Fine Dine'],
    menu: [
      { id: 'm9', name: 'Butter Chicken', description: 'Signature creamy butter chicken.', price: 600, rating: 4.8, image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=400', isVeg: false, category: 'Fine Dine' }
    ]
  },
  {
    id: 'res_10',
    name: 'Sharma Sweets & Restaurant',
    cuisine: ['Sweets', 'Snacks'],
    rating: 4.3,
    deliveryTime: '25 min',
    costForTwo: '₹400',
    image: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&q=80&w=800',
    isPromoted: false,
    categories: ['Sweets', 'Snacks'],
    menu: [
      { id: 'm10', name: 'Gulab Jamun', description: 'Hot gulab jamuns.', price: 60, rating: 4.5, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=400', isVeg: true, category: 'Sweets' }
    ]
  }
];
