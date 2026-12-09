# Electron desktop starter

Copy this template and both UI kits into a new project. Use pnpm and Node 22+. From a checkout of the template registry, the preferred bootstrap is:

```sh
python3 scripts/create-desktop.py ../my-app
cd ../my-app
pnpm install
pnpm dev
```

Alternatively, copy the three templates manually:

```sh
npx degit vaultia-app/vaultia-templates/src/desktop/electron-turbo-fsd my-app
cd my-app
npx degit vaultia-app/vaultia-templates/src/frontend/base-ui-react-kit packages/ui --force
npx degit vaultia-app/vaultia-templates/src/desktop/desktop-ui-react-kit packages/desktop-ui --force
pnpm install
pnpm dev
```

Run `pnpm check`, `pnpm build`, then `pnpm --filter @workspace/desktop package` for local unsigned packaging. Use native controls by default. Change appId and productName before distributing a new application, never for an existing user's app.

Home, Gallery and Settings demonstrate tabs, activity rail, resizable sidebars, inspector, focus, search (Cmd/Ctrl+K), theme and versioned layout restoration. All are examples, not product features. See [architecture](docs/architecture.md) and [rules](AGENTS.md). Platform smoke tests and signing are required before release.

Registry pull requests run manifest validation, typechecking and unit tests only. Cross-platform Electron build and packaging are opt-in via the registry's Desktop example workflow. The copied project's own CI is independent.
