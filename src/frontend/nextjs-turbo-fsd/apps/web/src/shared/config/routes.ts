/** Every URL in the app is built here, never as a string literal in a component. */
export const routes = {
  home: () => '/',
  orders: () => '/orders',
  order: (id: string) => `/orders/${id}`
} as const;
