export interface FoodCategory {
  id: string;
  name: string;
  itemCount: string;
  image: string;
}

export interface FeaturedRestaurant {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  deliveryTime: string;
  image: string;
}

export interface PopularDish {
  id: string;
  name: string;
  restaurant: string;
  price: number;
  image: string;
}

export const HERO_IMAGE =
  'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80';

export const FOOD_CATEGORIES: FoodCategory[] = [
  {
    id: 'pizza',
    name: 'Pizza',
    itemCount: '24 places',
    image:
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'burgers',
    name: 'Burgers',
    itemCount: '31 places',
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'biriyani',
    name: 'Biriyani',
    itemCount: '18 places',
    image:
      'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'chinese',
    name: 'Chinese',
    itemCount: '22 places',
    image:
      'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'desserts',
    name: 'Desserts',
    itemCount: '19 places',
    image:
      'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'drinks',
    name: 'Drinks',
    itemCount: '27 places',
    image:
      'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=400&q=80',
  },
];

export const FEATURED_RESTAURANTS: FeaturedRestaurant[] = [
  {
    id: 'star-kabab',
    name: 'Star Kabab & Restaurant',
    cuisine: 'Kabab, Grill & Mughlai',
    rating: 4.7,
    deliveryTime: '25–35 min',
    image:
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'sultans-dine',
    name: "Sultan's Dine",
    cuisine: 'Kacchi Biriyani & Traditional',
    rating: 4.8,
    deliveryTime: '30–40 min',
    image:
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'kacchi-bhai',
    name: 'Kacchi Bhai',
    cuisine: 'Basmati Kacchi & Roast',
    rating: 4.8,
    deliveryTime: '25–35 min',
    image:
      'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'haji-biriyani',
    name: 'Haji Biriyani',
    cuisine: 'Old Dhaka Mutton Biriyani',
    rating: 4.9,
    deliveryTime: '30–45 min',
    image:
      'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'takeout',
    name: 'Takeout',
    cuisine: 'Gourmet Burgers & Fries',
    rating: 4.6,
    deliveryTime: '20–30 min',
    image:
      'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'chillox',
    name: 'Chillox',
    cuisine: 'Smash Burgers & Shakes',
    rating: 4.7,
    deliveryTime: '20–30 min',
    image:
      'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80',
  },
];

export const POPULAR_DISHES: PopularDish[] = [
  {
    id: 'kacchi-biriyani',
    name: 'Basmati Kacchi Biriyani',
    restaurant: "Sultan's Dine",
    price: 450,
    image:
      'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'beef-cheese-burger',
    name: 'Double Beef Cheese Burger',
    restaurant: 'Takeout',
    price: 320,
    image:
      'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'reshmi-kabab-platter',
    name: 'Chicken Reshmi Kabab',
    restaurant: 'Star Kabab & Restaurant',
    price: 280,
    image:
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'smoky-bbq-burger',
    name: 'Smoky BBQ Smash Burger',
    restaurant: 'Chillox',
    price: 290,
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80',
  },
];
