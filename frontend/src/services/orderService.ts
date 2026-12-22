import axios from 'axios';
import { api } from './api';
import type { CreateOrderRequest, OrderResponse } from '../types/order';

function extractApiErrorMessage(error: unknown, fallback: string): string {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data;
    if (data && typeof data === 'object') {
      const record = data as Record<string, unknown>;
      if (typeof record.detail === 'string') {
        return record.detail;
      }
      const fieldErrors: string[] = [];
      for (const [key, val] of Object.entries(record)) {
        if (Array.isArray(val) && val.length > 0) {
          fieldErrors.push(`${key}: ${String(val[0])}`);
        } else if (typeof val === 'string') {
          fieldErrors.push(`${key}: ${val}`);
        }
      }
      if (fieldErrors.length > 0) {
        return fieldErrors.join(' | ');
      }
    }
    if (error.message) {
      return error.message;
    }
  }
  if (error instanceof Error && error.message) {
    return error.message;
  }
  return fallback;
}

export async function createOrder(
  payload: CreateOrderRequest
): Promise<OrderResponse> {
  try {
    const response = await api.post<OrderResponse>('/api/orders/', payload);
    return response.data;
  } catch (error) {
    throw new Error(extractApiErrorMessage(error, 'Failed to place order.'));
  }
}

export async function getOrders(): Promise<OrderResponse[]> {
  try {
    const response = await api.get<OrderResponse[]>('/api/orders/');
    return response.data;
  } catch (error) {
    throw new Error(extractApiErrorMessage(error, 'Failed to load orders.'));
  }
}
