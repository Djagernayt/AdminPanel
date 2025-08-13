import React, { useState, useEffect } from "react";

const WalletSection = () => {
  const [walletInfo, setWalletInfo] = useState(null);
  const [message, setMessage] = useState("");

  const fetchLatestWallet = async () => {
    try {
      const res = await fetch("https://sitworldstat.link/api/latest_wallet");
      if (res.status === 404) {
        setWalletInfo(null);
      } else {
        const data = await res.json();
        setWalletInfo(data);
      }
    } catch (err) {
      console.error("Ошибка получения данных кошелька:", err);
      setMessage("Ошибка получения данных");
    }
  };

  useEffect(() => {
    fetchLatestWallet();
  }, []);

  return (
    <div className="mt-8">
      <h2 className="text-2xl font-bold mb-4">Кошелек iFEHU</h2>
      <div className="bg-white p-6 rounded-md shadow space-y-4">
        {walletInfo ? (
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="font-medium">{walletInfo.filename}</span>
              <span className="text-sm text-gray-500">
                Последнее обновление:{" "}
                {new Date(walletInfo.uploaded_at).toLocaleDateString()}
              </span>
            </div>
            <div className="flex items-center gap-4">
              <a
                href={`https://sitworldstat.link/api/download_wallet/${walletInfo.id}`}
                className="px-4 py-2 bg-green-600 text-white rounded"
                download
              >
                Скачать файл
              </a>
              <button
                onClick={fetchLatestWallet}
                className="px-4 py-2 bg-blue-600 text-white rounded"
              >
                Обновить информацию
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-4 items-center justify-center">
            <span className="font-medium">Файл не загружен</span>
            <button
              onClick={fetchLatestWallet}
              className="px-4 py-2 bg-blue-600 text-white rounded"
            >
              Обновить информацию
            </button>
          </div>
        )}
      </div>
      {message && (
        <div className="mt-4 text-center">
          <p className="text-red-500">{message}</p>
        </div>
      )}
    </div>
  );
};

export default WalletSection;
