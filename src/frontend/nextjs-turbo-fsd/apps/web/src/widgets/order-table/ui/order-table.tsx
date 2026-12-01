import Link from 'next/link';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@workspace/ui';

import { type Order, OrderStatusBadge } from '@/entities/order';
import { routes } from '@/shared/config';
import { formatMoney } from '@/shared/lib';

export function OrderTable({ orders }: { orders: Order[] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Order</TableHead>
          <TableHead>Customer</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className='text-right'>Total</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {orders.map((order) => (
          <TableRow key={order.id}>
            <TableCell>
              <Link href={routes.order(order.id)} className='font-medium text-primary hover:underline'>
                {order.id}
              </Link>
            </TableCell>
            <TableCell>{order.customerName}</TableCell>
            <TableCell>
              <OrderStatusBadge status={order.status} />
            </TableCell>
            <TableCell className='text-right tabular-nums'>{formatMoney(order.total, order.currency)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
