import { Badge } from '@workspace/ui';

import type { OrderStatus } from '../model/order';

const STATUS: Record<OrderStatus, { label: string; variant: React.ComponentProps<typeof Badge>['variant'] }> = {
  pending: { label: 'Pending', variant: 'warning' },
  paid: { label: 'Paid', variant: 'info' },
  shipped: { label: 'Shipped', variant: 'success' },
  cancelled: { label: 'Cancelled', variant: 'secondary' }
};

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  const { label, variant } = STATUS[status];
  return <Badge variant={variant}>{label}</Badge>;
}
