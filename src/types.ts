export interface Review {
  id: string;
  userName: string;
  rating: number; // 1-5
  comment: string;
  date: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  isVeg: boolean;
  rating?: number;
  reviews?: Review[];
}

export interface Restaurant {
  id: string;
  name: string;
  cuisine: string[];
  rating: number;
  deliveryTime: string;
  costForTwo: string;
  image: string;
  isPromoted: boolean;
  offer?: string;
  categories: string[];
  menu: MenuItem[];
}

export interface CartItem extends MenuItem {
  quantity: number;
  restaurantId: string;
}

export interface Order {
  id: string;
  date: string;
  restaurantName: string;
  items: CartItem[];
  total: number;
  status: 'confirmed' | 'preparing' | 'out_for_delivery' | 'delivered' | 'cancelled';
  statusHistory: {
    status: 'confirmed' | 'preparing' | 'out_for_delivery' | 'delivered' | 'cancelled';
    timestamp: string;
  }[];
  deliveryInstructions?: string;
}
