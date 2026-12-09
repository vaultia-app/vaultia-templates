# Electron desktop starter

Copy this template and the Base UI and desktop UI kits into `packages/ui` and `packages/desktop-ui`. Use pnpm on Node 22+. Run `pnpm install`, `pnpm dev`, `pnpm check` and `pnpm build`. See `AGENTS.md` for process boundaries. This initial scaffold uses native window controls; custom titlebar and persistent layouts are subsequent milestones.

```sh
npx degit vaultia-app/vaultia-templates/src/desktop/electron-turbo-fsd my-app
cd my-app
npx degit vaultia-app/vaultia-templates/src/frontend/base-ui-react-kit packages/ui --force
npx degit vaultia-app/vaultia-templates/src/desktop/desktop-ui-react-kit packages/desktop-ui --force
pnpm install
pnpm dev
```
