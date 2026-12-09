import { contextBridge, ipcRenderer } from 'electron';
import { APP_INFO } from '../shared/ipc/channels';
import type { DesktopApi } from '../shared/ipc/contract';
const api: DesktopApi = { getAppInfo: () => ipcRenderer.invoke(APP_INFO) };
contextBridge.exposeInMainWorld('api', api);
