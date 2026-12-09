import type { AppInfoPort } from '../domain/app-info';
export const getAppInfo = (port: AppInfoPort) => port.get();
