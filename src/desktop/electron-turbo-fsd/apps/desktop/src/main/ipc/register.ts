import { ipcMain, type BrowserWindow } from 'electron';
import { APP_INFO, appInfoSchema, type AppInfo } from '../../shared/ipc/contract';
export function registerIpc(getWindow: () => BrowserWindow | null, info: () => AppInfo) {
  ipcMain.handle(APP_INFO, (event, ...args: unknown[]) => {
    const window = getWindow();
    if (!window || event.sender !== window.webContents || event.senderFrame !== window.webContents.mainFrame || args.length !== 0) throw new Error('Invalid request');
    return appInfoSchema.parse(info());
  });
}
