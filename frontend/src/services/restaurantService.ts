import axios from 'axios';
import { api } from './api';
import type { MenuItem, Restaurant } from '../types/restaurant';

function extractError(error: unknown, fallback: string): string {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data;
    if (data && typeof data === 'object' && 'detail' in data) {
      return String((data as { detail: unknown }).detail);
    }
    if (error.message) return error.message;
  }
  if (error instanceof Error && error.message) return error.message;
  return fallback;
}

export async function getRestaurants(params?: {
  search?: string;
  cuisine?: string;
}): Promise<Restaurant[]> {
  try {
    const response = await api.get<Restaurant[]>('/api/restaurants/', { params });
    return response.data;
  } catch (error) {
    throw new Error(extractError(error, 'Failed to load restaurants.'));
  }
}

export async function getRestaurantById(idOrSlug: string): Promise<Restaurant> {
  try {
    const response = await api.get<Restaurant>(`/api/restaurants/${idOrSlug}/`);
    return response.data;
  } catch (error) {
    throw new Error(extractError(error, 'Failed to load restaurant details.'));
  }
}

export async function getRestaurantMenu(
  idOrSlug: string,
  params?: { search?: string; category?: string }
): Promise<MenuItem[]> {
  try {
    const response = await api.get<MenuItem[]>(
      `/api/restaurants/${idOrSlug}/menu/`,
      { params }
    );
    return response.data;
  } catch (error) {
    throw new Error(extractError(error, 'Failed to load restaurant menu.'));
  }
}

export async function getMenuItems(params?: {
  search?: string;
  category?: string;
  restaurant?: string;
}): Promise<MenuItem[]> {
  try {
    const response = await api.get<MenuItem[]>('/api/menu-items/', { params });
    return response.data;
  } catch (error) {
    throw new Error(extractError(error, 'Failed to load menu items.'));
  }
}
