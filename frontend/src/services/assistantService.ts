import axios from 'axios';
import { api } from './api';
import type { AssistantChatResponse } from '../types/assistant';

export async function sendAssistantMessage(
  message: string
): Promise<AssistantChatResponse> {
  try {
    const response = await api.post<AssistantChatResponse>(
      '/api/assistant/chat/',
      { message },
      { timeout: 30000 }
    );
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const data = error.response?.data;
      if (data && typeof data === 'object' && 'detail' in data) {
        throw new Error(String((data as { detail: unknown }).detail));
      }
      if (error.message) {
        throw new Error(error.message);
      }
    }
    throw new Error('Unable to reach FoodEase AI right now. Please try again.');
  }
}
