import { z } from 'zod';
export { APP_INFO } from './channels';
export const appInfoSchema = z.object({ name: z.string(), version: z.string() });
export type AppInfo = z.infer<typeof appInfoSchema>;
export interface DesktopApi { getAppInfo(): Promise<AppInfo> }
