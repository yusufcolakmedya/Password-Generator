const { app, BrowserWindow, ipcMain, shell } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 930,
    height: 820,
    minWidth: 930,
    minHeight: 820,
    show: false,
    autoHideMenuBar: true,
    frame: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    },
    icon: path.join(__dirname, '..', 'icon.ico')
  });

  win.webContents.on('before-input-event', (event, input) => {
    if (input.control && (input.key === '+' || input.key === '-' || input.key === '0')) {
      event.preventDefault();
    }
    if (input.key === 'F5' || (input.control && input.key === 'r')) {
      event.preventDefault();
    }
  });

  win.loadFile(path.join(__dirname, '..', 'frontend', 'index.html'));
  win.removeMenu();

  win.once('ready-to-show', () => {
    win.show();
  });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});
ipcMain.on('open-external', (event, url) => {
  shell.openExternal(url);
});
