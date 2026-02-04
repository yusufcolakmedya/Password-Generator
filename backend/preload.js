const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
    minimize: () => ipcRenderer.send('app-minimize'),
    close: () => ipcRenderer.send('app-close'),
    openExternal: (url) => ipcRenderer.send('open-external', url)
});
