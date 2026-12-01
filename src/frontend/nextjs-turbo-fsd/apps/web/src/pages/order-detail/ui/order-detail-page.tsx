import { notFound } from 'next/navigation';
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '@workspace/ui';

import { canCancelOrder, getOrder, OrderStatusBadge } from '@/entities/order';
import { CancelOrderButton } from '@/features/cancel-order';
import { formatMoney } from '@/shared/lib';

export async function OrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const order = await getOrder(id);
  if (!order) notFound();

  return (
    <Card className='max-w-lg'>
      <CardHeader>
        <CardTitle>{order.id}</CardTitle>
        <CardDescription>
          {order.customerName} · {order.createdAt}
        </CardDescription>
        <CardAction>
          <OrderStatusBadge status={order.status} />
        </CardAction>
      </CardHeader>
      <CardContent className='flex items-center justify-between'>
        <span className='text-lg font-semibold tabular-nums'>{formatMoney(order.total, order.currency)}</span>
        <CancelOrderButton orderId={order.id} disabled={!canCancelOrder(order)} />
      </CardContent>
    </Card>
  );
}
