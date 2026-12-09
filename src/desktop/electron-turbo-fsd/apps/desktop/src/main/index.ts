import { app, BrowserWindow, Menu, session } from 'electron';
import { join } from 'node:path';
import { registerIpc } from './ipc/register';
import { getAppInfo } from './application/get-app-info';
import { appInfoAdapter } from './infrastructure/system/app-info';

let window: BrowserWindow | null = null;
function createWindow() {
  const current = new BrowserWindow({
    width: 1100, height: 760, minWidth: 760, minHeight: 480, show: false,
    webPreferences: { preload: join(__dirname, '../preload/index.js'), contextIsolation: true, sandbox: true, nodeIntegration: false },
  });
  window = current;
  current.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  current.webContents.on('will-navigate', event => event.preventDefault());
  current.webContents.on('render-process-gone', (_event, details) => {
    console.error('Renderer exited:', details.reason, details.exitCode);
  });
  current.once('ready-to-show', () => current.show());
  current.on('closed', () => { if (window === current) window = null; });
  const url = process.env.ELECTRON_RENDERER_URL;
  const loading = !app.isPackaged && url ? current.loadURL(url) : current.loadFile(join(__dirname, '../renderer/index.html'));
  void loading.catch(error => { console.error('Window load failed:', error); if (!current.isDestroyed()) current.destroy(); });
}
if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (window) { if (window.isMinimized()) window.restore(); window.focus(); }
  });
  void app.whenReady().then(() => {
    session.defaultSession.setPermissionRequestHandler((_contents, _permission, callback) => callback(false));
    session.defaultSession.setPermissionCheckHandler(() => false);
    Menu.setApplicationMenu(Menu.buildFromTemplate([
      ...(process.platform === 'darwin' ? [{ role: 'appMenu' as const }] : []),
      { role: 'fileMenu' }, { role: 'editMenu' }, { role: 'viewMenu' }, { role: 'windowMenu' },
    ]));
    registerIpc(() => window, () => getAppInfo(appInfoAdapter));
    createWindow();
    app.on('activate', () => { if (!window) createWindow(); });
  }).catch(error => { console.error('Startup failed:', error); app.quit(); });
  app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
}
