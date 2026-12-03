/// <reference path="./app-config.d.ts" />
// The single place the Next adapter reads the app's configuration from. Also bundled on the client (routing,
// navigation); the message loaders are lazy imports, so no messages ship until a request config calls them.
export { default as appConfig } from '@i18n/app-config';
