export interface AssistantRecommendation {
  restaurant_id: number;
  restaurant_slug: string;
  restaurant_name: string;
  item_id: number;
  item_name: string;
  price: string;
  image: string;
}

export interface AssistantChatResponse {
  reply: string;
  recommendations: AssistantRecommendation[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  recommendations?: AssistantRecommendation[];
  isError?: boolean;
}
