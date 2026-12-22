export interface OrderItemInput {
  item_id: string;
  item_name: string;
  unit_price: string;
  quantity: number;
}

export interface CreateOrderRequest {
  customer_name: string;
  phone: string;
  delivery_address: string;
  restaurant_id: string;
  restaurant_name: string;
  items: OrderItemInput[];
}

export interface OrderItemResponse {
  id: number;
  item_id: string;
  item_name: string;
  unit_price: string;
  quantity: number;
  subtotal: string;
}

export interface OrderResponse {
  id: number;
  customer_name: string;
  phone: string;
  delivery_address: string;
  restaurant_id: string;
  restaurant_name: string;
  payment_method: 'COD';
  status: 'Pending' | 'Preparing' | 'Out for Delivery' | 'Delivered';
  subtotal: string;
  delivery_fee: string;
  total: string;
  created_at: string;
  items: OrderItemResponse[];
}
