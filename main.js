const { app, BrowserWindow, ipcMain, Menu } = require('electron');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const drivelist = require('drivelist');
const speakeasy = require('speakeasy');
const QRCode = require('qrcode');
const bcrypt = require('bcrypt');

const USERS = {
  user1: {
    username: 'Rad',
    passwordHash: '123', 
    twoFactorSecret: '123' 
  },
  user2: {
    username: 'volshebnik',
    passwordHash: '123', 
    twoFactorSecret: '123' 
  }
};

let store; 
(async () => {
  const { default: Store } = await import('electron-store');
  store = new Store();
})();

let mainWindow;

let currentUser = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  mainWindow.loadFile(path.join(__dirname, 'dist/index.html'));
}

// app.whenReady().then(createWindow);

app.whenReady().then(() => {
  createWindow();
  // Menu.setApplicationMenu(null);
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

ipcMain.handle('check-key', async () => {
  // console.log('[MAIN] - ipcMain.handle("check-key") invoked');
  try {
    const usbPath = await findUSBDrive();
    // console.log('[MAIN] - USB path:', usbPath || 'не найден');
    if (!usbPath) throw new Error('Флешка не найдена');
    
    const keyFilePath = path.join(usbPath, 'key.txt');
    // console.log('[MAIN] - keyFilePath:', keyFilePath);
    if (!fs.existsSync(keyFilePath)) {
      // console.log('[MAIN] → Файл key.txt не найден на флешке');
      throw new Error('Файл с ключом не найден');
    }

    const keyData = fs.readFileSync(keyFilePath, 'utf-8');
    const isValid = validateKey(keyData);
    // console.log('[MAIN] - Key data is valid?', isValid);
    return isValid;
  } catch (error) {
    // console.error('Ошибка проверки ключа:', error);
    return false;
  }
});

ipcMain.handle('check-internet', async () => {
  // console.log('[MAIN] → ipcMain.handle("check-internet") invoked');
  const { default: isOnline } = await import('is-online');
  const online = await isOnline();
  // console.log('[MAIN] - Online:', online);
  return online;
});

ipcMain.handle('login', async (event, { username, password }) => {
  // console.log(`[MAIN] → login invoked by username: ${username}`);
  const userObj = Object.values(USERS).find(u => u.username === username);
  if (!userObj) {
    return { success: false, message: 'Пользователь не найден' };
  }
  // const password1 = password;
  // const saltRounds = 10;
  // bcrypt.hash(password1, saltRounds, (err, hash) => {
  //   if (err) {
  //     console.error(err);
  //     return;
  //   }
  //   console.log('Хэш для pass:', hash);
  // });  
  const match = await bcrypt.compare(password, userObj.passwordHash);
  if (!match) {
    return { success: false, message: 'Неверный пароль' };
  }

  currentUser = userObj.username;
  // console.log('[MAIN] - Current user set to:', currentUser);

  return { success: true };
});

ipcMain.handle('generate-2fa', async () => {
  // console.log('[MAIN] → generate-2fa invoked (demo only)');
  const secret = speakeasy.generateSecret({ length: 20 });
  // user2FASecret = secret.base32;
  const otpauth_url = secret.otpauth_url;
  const qrCodeDataURL = await QRCode.toDataURL(otpauth_url);
  // console.log('[MAIN] - Secret:', secret.base32);
  return { secret: secret.base32, qrCodeDataURL };
});

ipcMain.handle('verify-2fa', (event, { token }) => {
  // console.log('[MAIN] → verify-2fa invoked. token:', token);

  if (!currentUser) {
    // console.log('[MAIN] → No currentUser set. Verification fails.');
    return false;
  }

  const userObj = Object.values(USERS).find(u => u.username === currentUser);
  if (!userObj) {
    // console.log('[MAIN] → currentUser not found in USERS.');
    return false;
  }

  const verified = speakeasy.totp.verify({
    secret: userObj.twoFactorSecret,
    encoding: 'base32',
    token: token,
    window: 1
  });

  // console.log('[MAIN] → 2FA verified:', verified);
  return verified;
});


async function findUSBDrive() {
  const drives = await drivelist.list();
  const usbDrive = drives.find(drive => drive.isRemovable && drive.isUSB);
  if (usbDrive && usbDrive.mountpoints.length > 0) {
    return usbDrive.mountpoints[0].path;
  }
  return null;
}

// function validateKey(keyData) {
//   const expectedHash = '4e40dead060e24f5faadf6e67d7b32a5d7501528b6e3b2159f15dc8d9c010134';
//   const hash = crypto.createHash('sha256').update(keyData).digest('hex');
//   console.log('[MAIN] - Hash:', hash);
//   console.log('[MAIN] - Expected hash:', expectedHash);
//   return hash === expectedHash;
// }

function validateKey(keyData) {
  const expectedHash1 = '12345678901234567890123456789012345678901234567890123456789012345';
  const expectedHash2 = '12345678901234567890123456789012345678901234567890123456789012346'; 
  const hash = crypto.createHash('sha256').update(keyData).digest('hex');
  // console.log('[MAIN] - Hash:', hash);
  // console.log('[MAIN] - Expected hash1:', expectedHash1);
  // console.log('[MAIN] - Expected hash2:', expectedHash2);
  return hash === expectedHash1 || hash === expectedHash2;
}
