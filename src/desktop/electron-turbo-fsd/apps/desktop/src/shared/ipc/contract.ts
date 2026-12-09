import { z } from 'zod';
export const APP_INFO = 'app:info' as const;
export const appInfoSchema = z.object({ name: z.string(), version: z.string() });
export type AppInfo = z.infer<typeof appInfoSchema>;
export interface DesktopApi { getAppInfo(): Promise<AppInfo> }
