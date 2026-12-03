# shared/i18n

This app's i18n declaration. The UI strings live next door in `shared/locales/`. The setup, the message-file
conventions, and the checks are documented in `packages/i18n/README.md`.

```
shared/
├── i18n/
│   ├── i18n.config.ts   # defineI18n: locales, default locale, message loaders
│   └── generated/       # Git-ignored output of `bun run messages:build`; never edit
└── locales/             # The only files translators edit
    ├── en-US/           # Source locale: common.yaml, home.yaml, todos.yaml (one file per namespace)
    └── vi-VN/           # Same file names and keys as en-US
```

Turborepo runs `messages:build` before `dev`, `build`, `lint`, and `typecheck`; `dev` also runs `messages:watch`.
