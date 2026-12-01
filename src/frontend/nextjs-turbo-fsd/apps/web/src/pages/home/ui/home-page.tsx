import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@workspace/ui';

import { routes } from '@/shared/config';

export function HomePage() {
  return (
    <Card className='max-w-md'>
      <CardHeader>
        <CardTitle>Welcome</CardTitle>
        <CardDescription>Next.js + Turborepo + Feature-Sliced Design + design tokens.</CardDescription>
      </CardHeader>
      <CardContent>
        <Link href={routes.orders()} className='text-sm text-primary hover:underline'>
          View orders
        </Link>
      </CardContent>
    </Card>
  );
}
