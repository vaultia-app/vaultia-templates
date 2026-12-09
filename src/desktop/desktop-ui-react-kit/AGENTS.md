# Desktop UI rules

- Compose Base UI primitives; do not duplicate them. Use semantic tokens, kebab-case paths, named exports and data-slot.
- No Electron, IPC, persistence, routing, Zustand or business logic in components. Controlled props and callbacks only.
- Respect keyboard access, focus and light/dark themes. English comments.
