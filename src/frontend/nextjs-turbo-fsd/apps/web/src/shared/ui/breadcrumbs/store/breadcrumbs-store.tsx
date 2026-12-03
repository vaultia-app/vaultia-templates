'use client';

// The only file that knows the state library (zustand). To switch libraries, rewrite this file and keep
// the exports: BreadcrumbsProvider, useBreadcrumbs, useBreadcrumbActions.
import { createContext, useContext, useState } from 'react';
import { createStore, type StoreApi, useStore } from 'zustand';

import type { BreadcrumbItem } from './breadcrumb-item';

interface BreadcrumbActions {
  set: (items: readonly BreadcrumbItem[]) => void;
  clear: () => void;
}

interface BreadcrumbsState {
  items: readonly BreadcrumbItem[];
  actions: BreadcrumbActions;
}

const createBreadcrumbsStore = () =>
  createStore<BreadcrumbsState>()((set) => ({
    items: [],
    actions: {
      set: (items) => set({ items }),
      clear: () => set({ items: [] })
    }
  }));

const BreadcrumbsContext = createContext<StoreApi<BreadcrumbsState> | null>(null);

/** One store per provider, so server renders never share state between requests. */
export function BreadcrumbsProvider({ children }: { children: React.ReactNode }) {
  const [store] = useState(createBreadcrumbsStore);
  return <BreadcrumbsContext.Provider value={store}>{children}</BreadcrumbsContext.Provider>;
}

function useBreadcrumbsStore<T>(selector: (state: BreadcrumbsState) => T): T {
  const store = useContext(BreadcrumbsContext);
  if (!store) throw new Error('useBreadcrumbs* must be used inside <BreadcrumbsProvider>');
  return useStore(store, selector);
}

/** The current page's trail. */
export function useBreadcrumbs(): readonly BreadcrumbItem[] {
  return useBreadcrumbsStore((state) => state.items);
}

/** Stable setters: components that only write never re-render on changes. */
export function useBreadcrumbActions(): BreadcrumbActions {
  return useBreadcrumbsStore((state) => state.actions);
}
