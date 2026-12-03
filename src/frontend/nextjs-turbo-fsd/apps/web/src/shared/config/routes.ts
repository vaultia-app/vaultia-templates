/** Every URL in the app is built here, never as a string literal in a component. */
export const routes = {
  home: () => '/',
  todos: () => '/todos'
} as const;
