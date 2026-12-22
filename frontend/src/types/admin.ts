import type { OrderResponse } from './order';

export type OrderStatus = OrderResponse['status'];

export const ORDER_STATUS_OPTIONS: OrderStatus[] = [
  'Pending',
  'Preparing',
  'Out for Delivery',
  'Delivered',
];

export interface AdminDashboardStats {
  total_orders: number;
  pending_orders: number;
  preparing_orders: number;
  out_for_delivery_orders: number;
  delivered_orders: number;
  total_customers: number;
  delivered_revenue: string;
}

export interface AdminOrder extends OrderResponse {
  user_username: string | null;
}
