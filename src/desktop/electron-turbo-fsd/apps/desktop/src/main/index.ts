import { app, BrowserWindow } from 'electron';
import { join } from 'node:path';
import { registerIpc } from './ipc/register';
import { getAppInfo } from './application/get-app-info';
import { appInfoAdapter } from './infrastructure/system/app-info';
let window: BrowserWindow | null = null;
function createWindow() {
  window = new BrowserWindow({ width: 1100, height: 760, minWidth: 680, minHeight: 480, webPreferences: { preload: join(__dirname, '../preload/index.js'), contextIsolation: true, sandbox: true, nodeIntegration: false } });
  window.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  window.webContents.on('will-navigate', event => event.preventDefault());
  window.on('closed', () => { window = null; });
  const url = process.env.ELECTRON_RENDERER_URL;
  if (!app.isPackaged && url) void window.loadURL(url); else void window.loadFile(join(__dirname, '../renderer/index.html'));
}
void app.whenReady().then(() => { registerIpc(() => window, () => getAppInfo(appInfoAdapter)); createWindow(); app.on('activate', () => { if (!window) createWindow(); }); });
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
