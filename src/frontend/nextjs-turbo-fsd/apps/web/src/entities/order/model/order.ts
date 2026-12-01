export type OrderStatus = 'pending' | 'paid' | 'shipped' | 'cancelled';

export interface Order {
  id: string;
  customerName: string;
  total: number;
  currency: string;
  status: OrderStatus;
  createdAt: string;
}

export function canCancelOrder(order: Order): boolean {
  return order.status === 'pending' || order.status === 'paid';
}
