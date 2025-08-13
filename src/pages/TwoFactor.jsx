import React, { useState, useEffect } from 'react';

function TwoFactor({ on2FASuccess }) {
  const [qrCode, setQrCode] = useState('');
  const [token, setToken] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const setup2FA = async () => {
      const { qrCodeDataURL } = await window.electronAPI.generate2FA();
      setQrCode(qrCodeDataURL);
    };
    setup2FA();
  }, []);

  const handleVerify = async (e) => {
    e.preventDefault();
    const isValid = await window.electronAPI.verify2FA(token);
    if (isValid) {
      on2FASuccess();
    } else {
      setError('Неверный код. Попробуйте еще раз.');
    }
  };

  return (
    <div>
      <h2>Двухфакторная аутентификация</h2>
      {/* {qrCode && <img src={qrCode} alt="QR Code для Google Authenticator" />} */}
      <form onSubmit={handleVerify}>
        <div>
          <label>Введите код из Google Authenticator:</label>
          <input type="text" value={token} onChange={(e) => setToken(e.target.value)} />
        </div>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        <button type="submit">Подтвердить</button>
      </form>
    </div>
  );
}

export default TwoFactor;
