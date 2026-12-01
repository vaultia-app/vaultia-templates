'use client';

import { useTransition } from 'react';
import { LoadingButton } from '@workspace/ui';
import { toast } from 'sonner';

import { cancelOrderAction } from '../api/cancel-order';

export function CancelOrderButton({ orderId, disabled }: { orderId: string; disabled?: boolean }) {
  const [pending, startTransition] = useTransition();

  return (
    <LoadingButton
      variant='destructive'
      disabled={disabled}
      loading={pending}
      loadingText='Cancelling…'
      onClick={() =>
        startTransition(async () => {
          await cancelOrderAction(orderId);
          toast.success('Order cancelled');
        })
      }
    >
      Cancel order
    </LoadingButton>
  );
}
