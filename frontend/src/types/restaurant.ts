export interface Restaurant {
  id: number;
  slug: string;
  name: string;
  description: string;
  image: string;
  address: string;
  cuisine_type: string;
  rating: string;
  delivery_time: string;
  delivery_fee: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface MenuItem {
  id: number;
  slug: string;
  restaurant: number;
  restaurant_name: string;
  restaurant_slug: string;
  name: string;
  description: string;
  price: string;
  image: string;
  category: string;
  is_available: boolean;
  created_at: string;
  updated_at: string;
}
