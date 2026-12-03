'use client';

import { useEffect } from 'react';

import type { BreadcrumbItem } from './breadcrumb-item';
import { useBreadcrumbActions } from './breadcrumbs-store';

/** Publishes a page's trail while the page is mounted. Library-agnostic: it uses only the store's actions. */
export function useSetBreadcrumbs(items: readonly BreadcrumbItem[]): void {
  const { set, clear } = useBreadcrumbActions();
  // Pages pass a new array on every render; compare by content.
  const key = JSON.stringify(items);

  useEffect(() => {
    set(JSON.parse(key) as BreadcrumbItem[]);
    return clear;
  }, [key, set, clear]);
}
