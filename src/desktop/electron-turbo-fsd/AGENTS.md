# Electron starter rules

- Main: domain → no runtime dependencies; application → domain; infrastructure implements ports; index.ts composes adapters. IPC is a thin validated boundary.
- Renderer FSD: app → pages → widgets → features → entities → shared. Use slice public APIs. Only shared/api accesses window.api.
- Preload exposes named methods only; never expose ipcRenderer or arbitrary invoke. Keep isolation, sandbox and sender checks enabled.
- Use Base UI components and semantic tokens. Desktop UI is pure controlled presentation. English code comments and conventional commits.
- Run pnpm check and pnpm build before PR; validate template registry at repository root. Do not publish without owner approval.
