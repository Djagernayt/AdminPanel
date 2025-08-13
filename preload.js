const { contextBridge, ipcRenderer } = require('electron');

console.log('Preload script загружен');

contextBridge.exposeInMainWorld('electronAPI', {
  checkKey: () => ipcRenderer.invoke('check-key'),
  checkInternet: () => ipcRenderer.invoke('check-internet'),
  login: (credentials) => ipcRenderer.invoke('login', credentials),
  generate2FA: () => ipcRenderer.invoke('generate-2fa'),
  verify2FA: (token) => ipcRenderer.invoke('verify-2fa', { token })
});
