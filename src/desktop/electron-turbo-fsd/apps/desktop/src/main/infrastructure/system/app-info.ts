import { app } from 'electron';
import type { AppInfoPort } from '../../domain/app-info';
export const appInfoAdapter: AppInfoPort = { get: () => ({ name: app.getName(), version: app.getVersion() }) };
