import { getOrders } from '@/entities/order';
import { OrderTable } from '@/widgets/order-table';

export async function OrdersPage() {
  const orders = await getOrders();

  return (
    <section className='flex flex-col gap-4'>
      <h1 className='text-2xl font-semibold'>Orders</h1>
      <OrderTable orders={orders} />
    </section>
  );
}
