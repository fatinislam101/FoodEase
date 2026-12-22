import axios from 'axios';
import { api } from './api';
import type {
  AdminDashboardStats,
  AdminOrder,
  OrderStatus,
} from '../types/admin';

function extractAdminError(error: unknown, fallback: string): string {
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

export async function getAdminDashboard(): Promise<AdminDashboardStats> {
  try {
    const response = await api.get<AdminDashboardStats>('/api/admin/dashboard/');
    return response.data;
  } catch (error) {
    throw new Error(
      extractAdminError(error, 'Failed to load admin dashboard statistics.')
    );
  }
}

export async function getAdminOrders(
  status?: OrderStatus | 'All'
): Promise<AdminOrder[]> {
  try {
    const params = status && status !== 'All' ? { status } : undefined;
    const response = await api.get<AdminOrder[]>('/api/admin/orders/', { params });
    return response.data;
  } catch (error) {
    throw new Error(extractAdminError(error, 'Failed to load admin orders.'));
  }
}

export async function updateOrderStatus(
  orderId: number,
  status: OrderStatus
): Promise<AdminOrder> {
  try {
    const response = await api.patch<AdminOrder>(
      `/api/admin/orders/${orderId}/status/`,
      { status }
    );
    return response.data;
  } catch (error) {
    throw new Error(extractAdminError(error, 'Failed to update order status.'));
  }
}
