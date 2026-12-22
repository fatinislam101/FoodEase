import { FEATURED_RESTAURANTS, type FeaturedRestaurant } from './homeData';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  image: string;
}

export type CuisineFilter = 'All' | 'Biriyani' | 'Kabab & Grill' | 'Burgers';

export const CUISINE_FILTERS: CuisineFilter[] = [
  'All',
  'Biriyani',
  'Kabab & Grill',
  'Burgers',
];

const RESTAURANT_FILTER_MAP: Record<string, CuisineFilter[]> = {
  'star-kabab': ['Kabab & Grill'],
  'sultans-dine': ['Biriyani'],
  'kacchi-bhai': ['Biriyani'],
  'haji-biriyani': ['Biriyani'],
  takeout: ['Burgers'],
  chillox: ['Burgers'],
};

export const RESTAURANTS: FeaturedRestaurant[] = FEATURED_RESTAURANTS;

export const RESTAURANT_MENUS: Record<string, MenuItem[]> = {
  'star-kabab': [
    {
      id: 'star-beef-seekh-kabab',
      name: 'Beef Seekh Kabab',
      description: 'Charcoal-grilled minced beef skewers seasoned with traditional spices.',
      category: 'Kabab',
      price: 280,
      image:
        'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=80',
    },
    {
      id: 'star-chicken-reshmi-kabab',
      name: 'Chicken Reshmi Kabab',
      description: 'Tender marinated chicken pieces grilled over glowing coals.',
      category: 'Kabab',
      price: 280,
      image:
        'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=700&q=80',
    },
    {
      id: 'star-beef-boti-kabab',
      name: 'Beef Boti Kabab',
      description: 'Juicy spiced beef cubes roasted to a smoky finish.',
      category: 'Kabab',
      price: 320,
      image:
        'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=700&q=80',
    },
    {
      id: 'star-chicken-grill',
      name: 'Chicken Grill',
      description: 'Quarter spiced roast chicken served with house mint chutney.',
      category: 'Grill',
      price: 350,
      image:
        'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=700&q=80',
    },
  ],
  'sultans-dine': [
    {
      id: 'sultan-special-kacchi',
      name: 'Special Kacchi Biriyani',
      description: 'Slow-cooked aromatic basmati rice layered with tender spiced mutton.',
      category: 'Kacchi',
      price: 450,
      image:
        'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=700&q=80',
    },
    {
      id: 'sultan-mutton-tehari',
      name: 'Mutton Tehari',
      description: 'Fragrant chinigura rice cooked with mustard oil and spiced mutton.',
      category: 'Biriyani',
      price: 350,
      image:
        'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=700&q=80',
    },
    {
      id: 'sultan-chicken-roast',
      name: 'Chicken Roast',
      description: 'Classic Bangladeshi wedding-style rich and mildly sweet chicken roast.',
      category: 'Side',
      price: 180,
      image:
        'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=700&q=80',
    },
    {
      id: 'sultan-borhani',
      name: 'Borhani',
      description: 'Chilled spiced yogurt drink with mint and roasted cumin.',
      category: 'Drink',
      price: 80,
      image:
        'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=700&q=80',
    },
  ],
  'kacchi-bhai': [
    {
      id: 'kb-basmati-kacchi',
      name: 'Basmati Kacchi Biriyani',
      description: 'Long-grain basmati rice steamed with saffron, potatoes, and mutton.',
      category: 'Kacchi',
      price: 450,
      image:
        'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=700&q=80',
    },
    {
      id: 'kb-mutton-kacchi',
      name: 'Mutton Kacchi',
      description: 'Generous portion of signature dum-cooked mutton kacchi.',
      category: 'Kacchi',
      price: 480,
      image:
        'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=700&q=80',
    },
    {
      id: 'kb-chicken-roast',
      name: 'Chicken Roast',
      description: 'Slow-braised golden chicken roast in a rich spiced gravy.',
      category: 'Side',
      price: 180,
      image:
        'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=700&q=80',
    },
    {
      id: 'kb-jali-kabab',
      name: 'Jali Kabab',
      description: 'Crispy egg-netted minced beef patty, a classic kacchi companion.',
      category: 'Kabab',
      price: 120,
      image:
        'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=700&q=80',
    },
  ],
  'haji-biriyani': [
    {
      id: 'haji-old-dhaka-biriyani',
      name: 'Old Dhaka Mutton Biriyani',
      description: 'Traditional mustard-oil mutton biriyani with aromatic chinigura rice.',
      category: 'Biriyani',
      price: 250,
      image:
        'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=700&q=80',
    },
    {
      id: 'haji-beef-tehari',
      name: 'Beef Tehari',
      description: 'Old Dhaka style spiced beef cubes folded into fragrant rice.',
      category: 'Biriyani',
      price: 220,
      image:
        'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=700&q=80',
    },
    {
      id: 'haji-chicken-roast',
      name: 'Chicken Roast',
      description: 'Savory spiced chicken roast prepared in traditional ghee.',
      category: 'Side',
      price: 180,
      image:
        'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?auto=format&fit=crop&w=700&q=80',
    },
    {
      id: 'haji-borhani',
      name: 'Borhani',
      description: 'Refreshing spiced yogurt drink to pair with biriyani.',
      category: 'Drink',
      price: 70,
      image:
        'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=700&q=80',
    },
  ],
  takeout: [
    {
      id: 'takeout-classic-beef',
      name: 'Classic Beef Burger',
      description: 'Grilled beef patty with cheddar, crisp lettuce, and house sauce.',
      category: 'Burger',
      price: 280,
      image:
        'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80',
    },
    {
      id: 'takeout-double-beef-cheese',
      name: 'Double Beef Cheese Burger',
      description: 'Two seared beef patties layered with melted cheddar on a toasted bun.',
      category: 'Burger',
      price: 320,
      image:
        'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=700&q=80',
    },
    {
      id: 'takeout-chicken-burger',
      name: 'Chicken Burger',
      description: 'Crispy seasoned chicken fillet with garlic mayo and pickles.',
      category: 'Burger',
      price: 250,
      image:
        'https://images.unsplash.com/photo-1615297928064-24977384d0da?auto=format&fit=crop&w=700&q=80',
    },
    {
      id: 'takeout-french-fries',
      name: 'French Fries',
      description: 'Golden crispy potato fries tossed with sea salt.',
      category: 'Sides',
      price: 120,
      image:
        'https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=700&q=80',
    },
  ],
  chillox: [
    {
      id: 'chillox-smoky-bbq',
      name: 'Smoky BBQ Smash Burger',
      description: 'Smashed beef patty glazed in smoky barbecue sauce and cheddar.',
      category: 'Burger',
      price: 290,
      image:
        'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80',
    },
    {
      id: 'chillox-naga-drums',
      name: 'Naga Drums',
      description: 'Crispy fried chicken drumsticks coated in fiery Bangladeshi naga glaze.',
      category: 'Sides',
      price: 280,
      image:
        'https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=700&q=80',
    },
    {
      id: 'chillox-chicken-cheese',
      name: 'Chicken Cheese Burger',
      description: 'Juicy grilled chicken patty topped with melted cheese and herb mayo.',
      category: 'Burger',
      price: 320,
      image:
        'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=700&q=80',
    },
    {
      id: 'chillox-loaded-fries',
      name: 'Loaded Fries',
      description: 'Crispy fries drizzled with warm cheese sauce and spiced jalapeños.',
      category: 'Sides',
      price: 220,
      image:
        'https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=700&q=80',
    },
  ],
};

export function getRestaurantById(id: string): FeaturedRestaurant | undefined {
  return RESTAURANTS.find((restaurant) => restaurant.id === id);
}

export function getMenuByRestaurantId(id: string): MenuItem[] {
  return RESTAURANT_MENUS[id] ?? [];
}

export function matchesCuisineFilter(
  restaurantId: string,
  filter: CuisineFilter
): boolean {
  if (filter === 'All') return true;
  return RESTAURANT_FILTER_MAP[restaurantId]?.includes(filter) ?? false;
}
