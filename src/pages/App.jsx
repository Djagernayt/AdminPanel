import React, { useState } from 'react';
import { HashRouter as Router } from 'react-router-dom';
import Login from './Login';
import TwoFactor from './TwoFactor';
import AdminPanel from './AdminPanel';

function App() {
  // Этапы: 'flash' -> 'login' -> 'twofa' -> 'admin'
  const [stage, setStage] = useState('flash');
  const [errorMessage, setErrorMessage] = useState('');

  const handleFlashCheck = async () => {
    // console.log('[RENDERER] → handleFlashCheck invoked');
    const keyValid = await window.electronAPI.checkKey();
    // console.log('[RENDERER] → keyValid:', keyValid);
    if (!keyValid) {
      setErrorMessage('Флешка не найдена или ключ неверен. Попробуйте снова.');
      return;
    }
    const internetConnected = await window.electronAPI.checkInternet();
    // console.log('[RENDERER] → internetConnected:', internetConnected);
    if (!internetConnected) {
      setErrorMessage('Нет подключения к интернету. Проверьте соединение.');
      return;
    }
    // console.log('[RENDERER] → Всё ок, меняем stage на "login"');
    setStage('login');
  };

  if (stage === 'flash') {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <h2 className="text-2xl font-medium mb-4">
          Пожалуйста, вставьте флешку с ключом
        </h2>
        <button
          onClick={handleFlashCheck}
          className="px-6 py-3 text-lg bg-blue-600 text-white rounded"
        >
          Ключ вставлен
        </button>
        {errorMessage && <p className="mt-4 text-red-500">{errorMessage}</p>}
      </div>
    );
  }

  if (stage === 'login') {
    return <Login onLoginSuccess={() => setStage('twofa')} />;
  }

  if (stage === 'twofa') {
    return <TwoFactor on2FASuccess={() => setStage('admin')} />;
  }

  if (stage === 'admin') {
    return (
      <Router>
        <AdminPanel />
      </Router>
    );
  }

  return null;
}

export default App;


