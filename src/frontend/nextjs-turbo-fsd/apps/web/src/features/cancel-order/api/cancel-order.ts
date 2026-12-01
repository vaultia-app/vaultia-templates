'use server';

import { revalidatePath } from 'next/cache';

import { cancelOrder } from '@/entities/order';
import { routes } from '@/shared/config';

export async function cancelOrderAction(orderId: string): Promise<void> {
  await cancelOrder(orderId);
  revalidatePath(routes.orders());
  revalidatePath(routes.order(orderId));
}
