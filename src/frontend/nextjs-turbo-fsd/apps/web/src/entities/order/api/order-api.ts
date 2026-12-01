import type { Order } from '../model/order';

// Example in-memory data so the skeleton runs without a backend.
// Replace each function body with a call through @/shared/api, for example:
//   return http<Order[]>('/orders', { next: { tags: ['orders'] } });
const orders: Order[] = [
  { id: 'ord_1001', customerName: 'Linh Nguyen', total: 129.5, currency: 'USD', status: 'paid', createdAt: '2026-11-28' },
  { id: 'ord_1002', customerName: 'Minh Tran', total: 48, currency: 'USD', status: 'pending', createdAt: '2026-11-29' },
  { id: 'ord_1003', customerName: 'An Le', total: 312.99, currency: 'USD', status: 'shipped', createdAt: '2026-11-30' }
];

export async function getOrders(): Promise<Order[]> {
  return orders;
}

export async function getOrder(id: string): Promise<Order | undefined> {
  return orders.find((order) => order.id === id);
}

export async function cancelOrder(id: string): Promise<void> {
  const order = orders.find((item) => item.id === id);
  if (order) order.status = 'cancelled';
}
