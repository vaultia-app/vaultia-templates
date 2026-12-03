'use client';

import type { BreadcrumbItem } from '../store/breadcrumb-item';
import { useSetBreadcrumbs } from '../store/use-set-breadcrumbs';

/** Drop into a Server Component page to publish its trail: `<SetBreadcrumbs items={[…]} />`. Renders nothing. */
export function SetBreadcrumbs({ items }: { items: readonly BreadcrumbItem[] }) {
  useSetBreadcrumbs(items);
  return null;
}
