import {
  getMenuByRestaurantId,
  type MenuItem,
  RESTAURANT_MENUS,
  RESTAURANTS,
} from '../data/restaurantsData';
import type { FeaturedRestaurant } from '../data/homeData';
import { formatBDT } from './currency';

export interface AssistantRecommendation {
  restaurant: FeaturedRestaurant;
  items: MenuItem[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  recommendations?: AssistantRecommendation[];
}

export const INITIAL_WELCOME_MESSAGE =
  "Hi! I'm FoodEase AI. Looking for something delicious today? I can help you discover restaurants, explore menus, and find your next favourite meal!";

export const SUGGESTION_CHIPS = [
  'Find Biriyani',
  'Show Burgers',
  'Recommend Restaurants',
  'Help Me Choose',
] as const;

export function formatMessageTime(date = new Date()): string {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function extractBudget(query: string): number | null {
  const budgetMatch =
    query.match(/(?:৳|tk|taka|bdt|under|below|within|for|budget)\s*(\d{2,4})/i) ??
    query.match(/(\d{2,4})\s*(?:৳|tk|taka|bdt)/i);
  if (!budgetMatch) return null;
  const amount = Number(budgetMatch[1]);
  return Number.isFinite(amount) && amount > 0 ? amount : null;
}

function findMatchingMenuItems(
  restaurantId: string,
  keywords: string[]
): MenuItem[] {
  const menu = getMenuByRestaurantId(restaurantId);
  return menu.filter((item) => {
    const haystack = `${item.name} ${item.category} ${item.description}`.toLowerCase();
    return keywords.some((kw) => haystack.includes(kw));
  });
}

export function generateAssistantReply(rawQuery: string): {
  text: string;
  recommendations?: AssistantRecommendation[];
} {
  const query = rawQuery.trim().toLowerCase();

  if (!query) {
    return {
      text: 'Tell me what you are craving—like Biriyani, Kabab, Burgers, or a budget in ৳—and I will suggest options from our menu!',
    };
  }

  // 1. Budget-based query (e.g. "What can I eat for ৳300?")
  const budget = extractBudget(rawQuery);
  if (budget !== null) {
    const recs: AssistantRecommendation[] = [];
    for (const restaurant of RESTAURANTS) {
      const affordable = (RESTAURANT_MENUS[restaurant.id] ?? []).filter(
        (item) => item.price <= budget
      );
      if (affordable.length > 0) {
        recs.push({ restaurant, items: affordable.slice(0, 3) });
      }
    }

    if (recs.length === 0) {
      return {
        text: `I couldn't find items at or below ${formatBDT(budget)}. Our demo menu items start from ${formatBDT(70)} (Borhani) and ${formatBDT(120)} (Sides & Kabab). Try a slightly higher budget!`,
      };
    }

    return {
      text: `Here are great options at or under ${formatBDT(budget)} across our Dhaka kitchens:`,
      recommendations: recs.slice(0, 4),
    };
  }

  // 2. Direct restaurant name match
  const matchedRestaurant = RESTAURANTS.find(
    (r) =>
      query.includes(r.name.toLowerCase()) ||
      query.includes(r.id.replace('-', ' '))
  );
  if (matchedRestaurant) {
    return {
      text: `Here is what's popular at ${matchedRestaurant.name} (${matchedRestaurant.cuisine}):`,
      recommendations: [
        {
          restaurant: matchedRestaurant,
          items: getMenuByRestaurantId(matchedRestaurant.id).slice(0, 4),
        },
      ],
    };
  }

  // 3. Biriyani / Kacchi / Tehari
  if (
    ['biriyani', 'biryani', 'kacchi', 'tehari', 'borhani', 'roast'].some((k) =>
      query.includes(k)
    )
  ) {
    const ids = ['sultans-dine', 'kacchi-bhai', 'haji-biriyani'];
    const recs: AssistantRecommendation[] = ids
      .map((id) => {
        const restaurant = RESTAURANTS.find((r) => r.id === id);
        if (!restaurant) return null;
        const matched = findMatchingMenuItems(id, [
          'kacchi',
          'biriyani',
          'tehari',
          'roast',
          'borhani',
        ]);
        return {
          restaurant,
          items: (matched.length ? matched : getMenuByRestaurantId(id)).slice(0, 3),
        };
      })
      .filter((r): r is AssistantRecommendation => r !== null);

    return {
      text: 'For authentic Kacchi and Biriyani, check out these top-rated spots:',
      recommendations: recs,
    };
  }

  // 4. Burgers / Fries / Naga
  if (
    ['burger', 'burgers', 'smash', 'fries', 'naga', 'takeout', 'chillox'].some((k) =>
      query.includes(k)
    )
  ) {
    const ids = ['takeout', 'chillox'];
    const recs: AssistantRecommendation[] = ids
      .map((id) => {
        const restaurant = RESTAURANTS.find((r) => r.id === id);
        if (!restaurant) return null;
        return {
          restaurant,
          items: getMenuByRestaurantId(id).slice(0, 3),
        };
      })
      .filter((r): r is AssistantRecommendation => r !== null);

    return {
      text: 'Craving burgers or crispy sides? Here are our top burger kitchens:',
      recommendations: recs,
    };
  }

  // 5. Kabab / Grill
  if (
    ['kabab', 'kebab', 'grill', 'seekh', 'reshmi', 'boti', 'mughlai'].some((k) =>
      query.includes(k)
    )
  ) {
    const starKabab = RESTAURANTS.find((r) => r.id === 'star-kabab');
    if (starKabab) {
      return {
        text: 'For charcoal-grilled kababs and Mughlai classics, Star Kabab & Restaurant is a great pick:',
        recommendations: [
          {
            restaurant: starKabab,
            items: getMenuByRestaurantId(starKabab.id).slice(0, 4),
          },
        ],
      };
    }
  }

  // 6. General recommendation / Help Me Choose
  if (
    [
      'recommend',
      'help me choose',
      'choose',
      'suggest',
      'restaurant',
      'best',
      'popular',
      'hungry',
      'eat',
      'menu',
    ].some((k) => query.includes(k))
  ) {
    const picks = ['sultans-dine', 'star-kabab', 'chillox']
      .map((id) => {
        const restaurant = RESTAURANTS.find((r) => r.id === id);
        if (!restaurant) return null;
        return {
          restaurant,
          items: getMenuByRestaurantId(id).slice(0, 2),
        };
      })
      .filter((r): r is AssistantRecommendation => r !== null);

    return {
      text: 'Here are three popular picks across Biriyani, Kabab, and Burgers to help you decide:',
      recommendations: picks,
    };
  }

  // 7. Greeting
  if (['hi', 'hello', 'hey', 'salam', 'assalamu'].some((k) => query.startsWith(k))) {
    return {
      text: "Hello! Ask me about Biriyani, Kababs, Burgers, any of our 6 Dhaka restaurants, or what you can order for a budget like ৳300.",
    };
  }

  // 8. Unsupported / fallback
  return {
    text: "I'm currently a frontend demo assistant, so I can only help with our 6 featured Dhaka restaurants and their menus. Try asking \"Where can I get kacchi?\", \"Suggest a burger\", \"Show me kabab restaurants\", or \"What can I eat for ৳300?\"",
  };
}
