import React, { useState, useEffect } from "react";
import NewsManager from "./NewsManager";

const SettingsPage = () => {
  const [privacyRU, setPrivacyRU] = useState(null);
  const [selectedPrivacyRU, setSelectedPrivacyRU] = useState(null);
  const [privacyRUMessage, setPrivacyRUMessage] = useState("");

  const fetchPrivacyRU = async () => {
    try {
      const res = await fetch("https://sitworldstat.link/api/latest_privacy_ru");
      if (res.status === 404) {
        setPrivacyRU(null);
      } else {
        const data = await res.json();
        setPrivacyRU(data);
      }
    } catch (err) {
      console.error("Ошибка получения политики конфиденциальности RU:", err);
    }
  };

  useEffect(() => {
    fetchPrivacyRU();
  }, []);

  const onPrivacyRUFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedPrivacyRU(e.target.files[0]);
    }
  };

  const handlePrivacyRUUpload = async () => {
    if (!selectedPrivacyRU) {
      setPrivacyRUMessage("Пожалуйста, выберите файл для загрузки");
      return;
    }
    setPrivacyRUMessage("");
    const formData = new FormData();
    formData.append("file", selectedPrivacyRU);
    try {
      const res = await fetch("https://sitworldstat.link/api/upload_privacy_ru", {
        method: "POST",
        body: formData,
      });
      if (!res.ok) throw new Error("Ошибка загрузки файла");
      const data = await res.json();
      setPrivacyRU(data);
      setPrivacyRUMessage("Файл успешно загружен");
    } catch (err) {
      console.error(err);
      setPrivacyRUMessage("Ошибка при загрузке файла");
    }
  };

  const handlePrivacyRUUpdate = async () => {
    if (!selectedPrivacyRU) {
      setPrivacyRUMessage("Пожалуйста, выберите файл для обновления");
      return;
    }
    if (!privacyRU || !privacyRU.id) {
      setPrivacyRUMessage("Нет существующей записи для обновления");
      return;
    }
    setPrivacyRUMessage("");
    const formData = new FormData();
    formData.append("file", selectedPrivacyRU);
    try {
      const res = await fetch(`https://sitworldstat.link/api/upload_privacy_ru/${privacyRU.id}`, {
        method: "PUT",
        body: formData,
      });
      if (!res.ok) throw new Error("Ошибка обновления файла");
      const data = await res.json();
      setPrivacyRU(data);
      setPrivacyRUMessage("Файл успешно обновлен");
    } catch (err) {
      console.error(err);
      setPrivacyRUMessage("Ошибка при обновлении файла");
    }
  };

  const [privacyUS, setPrivacyUS] = useState(null);
  const [selectedPrivacyUS, setSelectedPrivacyUS] = useState(null);
  const [privacyUSMessage, setPrivacyUSMessage] = useState("");

  const fetchPrivacyUS = async () => {
    try {
      const res = await fetch("https://sitworldstat.link/api/latest_privacy_us");
      if (res.status === 404) {
        setPrivacyUS(null);
      } else {
        const data = await res.json();
        setPrivacyUS(data);
      }
    } catch (err) {
      console.error("Ошибка получения политики конфиденциальности US:", err);
    }
  };

  useEffect(() => {
    fetchPrivacyUS();
  }, []);

  const onPrivacyUSFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedPrivacyUS(e.target.files[0]);
    }
  };

  const handlePrivacyUSUpload = async () => {
    if (!selectedPrivacyUS) {
      setPrivacyUSMessage("Пожалуйста, выберите файл для загрузки");
      return;
    }
    setPrivacyUSMessage("");
    const formData = new FormData();
    formData.append("file", selectedPrivacyUS);
    try {
      const res = await fetch("https://sitworldstat.link/api/upload_privacy_us", {
        method: "POST",
        body: formData,
      });
      if (!res.ok) throw new Error("Ошибка загрузки файла");
      const data = await res.json();
      setPrivacyUS(data);
      setPrivacyUSMessage("Файл успешно загружен");
    } catch (err) {
      console.error(err);
      setPrivacyUSMessage("Ошибка при загрузке файла");
    }
  };

  const handlePrivacyUSUpdate = async () => {
    if (!selectedPrivacyUS) {
      setPrivacyUSMessage("Пожалуйста, выберите файл для обновления");
      return;
    }
    if (!privacyUS || !privacyUS.id) {
      setPrivacyUSMessage("Нет существующей записи для обновления");
      return;
    }
    setPrivacyUSMessage("");
    const formData = new FormData();
    formData.append("file", selectedPrivacyUS);
    try {
      const res = await fetch(`https://sitworldstat.link/api/upload_privacy_us/${privacyUS.id}`, {
        method: "PUT",
        body: formData,
      });
      if (!res.ok) throw new Error("Ошибка обновления файла");
      const data = await res.json();
      setPrivacyUS(data);
      setPrivacyUSMessage("Файл успешно обновлен");
    } catch (err) {
      console.error(err);
      setPrivacyUSMessage("Ошибка при обновлении файла");
    }
  };

  const [termsRU, setTermsRU] = useState(null);
  const [selectedTermsRU, setSelectedTermsRU] = useState(null);
  const [termsRUMessage, setTermsRUMessage] = useState("");

  const fetchTermsRU = async () => {
    try {
      const res = await fetch("https://sitworldstat.link/api/latest_terms_ru");
      if (res.status === 404) {
        setTermsRU(null);
      } else {
        const data = await res.json();
        setTermsRU(data);
      }
    } catch (err) {
      console.error("Ошибка получения условий использования RU:", err);
    }
  };

  useEffect(() => {
    fetchTermsRU();
  }, []);

  const onTermsRUFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedTermsRU(e.target.files[0]);
    }
  };

  const handleTermsRUUpload = async () => {
    if (!selectedTermsRU) {
      setTermsRUMessage("Пожалуйста, выберите файл для загрузки");
      return;
    }
    setTermsRUMessage("");
    const formData = new FormData();
    formData.append("file", selectedTermsRU);
    try {
      const res = await fetch("https://sitworldstat.link/api/upload_terms_ru", {
        method: "POST",
        body: formData,
      });
      if (!res.ok) throw new Error("Ошибка загрузки файла");
      const data = await res.json();
      setTermsRU(data);
      setTermsRUMessage("Файл успешно загружен");
    } catch (err) {
      console.error(err);
      setTermsRUMessage("Ошибка при загрузке файла");
    }
  };

  const handleTermsRUUpdate = async () => {
    if (!selectedTermsRU) {
      setTermsRUMessage("Пожалуйста, выберите файл для обновления");
      return;
    }
    if (!termsRU || !termsRU.id) {
      setTermsRUMessage("Нет существующей записи для обновления");
      return;
    }
    setTermsRUMessage("");
    const formData = new FormData();
    formData.append("file", selectedTermsRU);
    try {
      const res = await fetch(`https://sitworldstat.link/api/upload_terms_ru/${termsRU.id}`, {
        method: "PUT",
        body: formData,
      });
      if (!res.ok) throw new Error("Ошибка обновления файла");
      const data = await res.json();
      setTermsRU(data);
      setTermsRUMessage("Файл успешно обновлен");
    } catch (err) {
      console.error(err);
      setTermsRUMessage("Ошибка при обновлении файла");
    }
  };

  const [termsUS, setTermsUS] = useState(null);
  const [selectedTermsUS, setSelectedTermsUS] = useState(null);
  const [termsUSMessage, setTermsUSMessage] = useState("");

  const fetchTermsUS = async () => {
    try {
      const res = await fetch("https://sitworldstat.link/api/latest_terms_us");
      if (res.status === 404) {
        setTermsUS(null);
      } else {
        const data = await res.json();
        setTermsUS(data);
      }
    } catch (err) {
      console.error("Ошибка получения условий использования US:", err);
    }
  };

  useEffect(() => {
    fetchTermsUS();
  }, []);

  const onTermsUSFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedTermsUS(e.target.files[0]);
    }
  };

  const handleTermsUSUpload = async () => {
    if (!selectedTermsUS) {
      setTermsUSMessage("Пожалуйста, выберите файл для загрузки");
      return;
    }
    setTermsUSMessage("");
    const formData = new FormData();
    formData.append("file", selectedTermsUS);
    try {
      const res = await fetch("https://sitworldstat.link/api/upload_terms_us", {
        method: "POST",
        body: formData,
      });
      if (!res.ok) throw new Error("Ошибка загрузки файла");
      const data = await res.json();
      setTermsUS(data);
      setTermsUSMessage("Файл успешно загружен");
    } catch (err) {
      console.error(err);
      setTermsUSMessage("Ошибка при загрузке файла");
    }
  };

  const handleTermsUSUpdate = async () => {
    if (!selectedTermsUS) {
      setTermsUSMessage("Пожалуйста, выберите файл для обновления");
      return;
    }
    if (!termsUS || !termsUS.id) {
      setTermsUSMessage("Нет существующей записи для обновления");
      return;
    }
    setTermsUSMessage("");
    const formData = new FormData();
    formData.append("file", selectedTermsUS);
    try {
      const res = await fetch(`https://sitworldstat.link/api/upload_terms_us/${termsUS.id}`, {
        method: "PUT",
        body: formData,
      });
      if (!res.ok) throw new Error("Ошибка обновления файла");
      const data = await res.json();
      setTermsUS(data);
      setTermsUSMessage("Файл успешно обновлен");
    } catch (err) {
      console.error(err);
      setTermsUSMessage("Ошибка при обновлении файла");
    }
  };

  const [disclaimerRU, setDisclaimerRU] = useState(null);
  const [selectedDisclaimerRU, setSelectedDisclaimerRU] = useState(null);
  const [disclaimerRUMessage, setDisclaimerRUMessage] = useState("");

  const fetchDisclaimerRU = async () => {
    try {
      const res = await fetch("https://sitworldstat.link/api/latest_disclaimer_ru");
      if (res.status === 404) {
        setDisclaimerRU(null);
      } else {
        const data = await res.json();
        setDisclaimerRU(data);
      }
    } catch (err) {
      console.error("Ошибка получения отказа от ответственности RU:", err);
    }
  };

  useEffect(() => {
    fetchDisclaimerRU();
  }, []);

  const onDisclaimerRUFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedDisclaimerRU(e.target.files[0]);
    }
  };

  const handleDisclaimerRUUpload = async () => {
    if (!selectedDisclaimerRU) {
      setDisclaimerRUMessage("Пожалуйста, выберите файл для загрузки");
      return;
    }
    setDisclaimerRUMessage("");
    const formData = new FormData();
    formData.append("file", selectedDisclaimerRU);
    try {
      const res = await fetch("https://sitworldstat.link/api/upload_disclaimer_ru", {
        method: "POST",
        body: formData,
      });
      if (!res.ok) throw new Error("Ошибка загрузки файла");
      const data = await res.json();
      setDisclaimerRU(data);
      setDisclaimerRUMessage("Файл успешно загружен");
    } catch (err) {
      console.error(err);
      setDisclaimerRUMessage("Ошибка при загрузке файла");
    }
  };

  const handleDisclaimerRUUpdate = async () => {
    if (!selectedDisclaimerRU) {
      setDisclaimerRUMessage("Пожалуйста, выберите файл для обновления");
      return;
    }
    if (!disclaimerRU || !disclaimerRU.id) {
      setDisclaimerRUMessage("Нет существующей записи для обновления");
      return;
    }
    setDisclaimerRUMessage("");
    const formData = new FormData();
    formData.append("file", selectedDisclaimerRU);
    try {
      const res = await fetch(`https://sitworldstat.link/api/upload_disclaimer_ru/${disclaimerRU.id}`, {
        method: "PUT",
        body: formData,
      });
      if (!res.ok) throw new Error("Ошибка обновления файла");
      const data = await res.json();
      setDisclaimerRU(data);
      setDisclaimerRUMessage("Файл успешно обновлен");
    } catch (err) {
      console.error(err);
      setDisclaimerRUMessage("Ошибка при обновлении файла");
    }
  };

  // US
  const [disclaimerUS, setDisclaimerUS] = useState(null);
  const [selectedDisclaimerUS, setSelectedDisclaimerUS] = useState(null);
  const [disclaimerUSMessage, setDisclaimerUSMessage] = useState("");

  const fetchDisclaimerUS = async () => {
    try {
      const res = await fetch("https://sitworldstat.link/api/latest_disclaimer_us");
      if (res.status === 404) {
        setDisclaimerUS(null);
      } else {
        const data = await res.json();
        setDisclaimerUS(data);
      }
    } catch (err) {
      console.error("Ошибка получения отказа от ответственности US:", err);
    }
  };

  useEffect(() => {
    fetchDisclaimerUS();
  }, []);

  const onDisclaimerUSFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedDisclaimerUS(e.target.files[0]);
    }
  };

  const handleDisclaimerUSUpload = async () => {
    if (!selectedDisclaimerUS) {
      setDisclaimerUSMessage("Пожалуйста, выберите файл для загрузки");
      return;
    }
    setDisclaimerUSMessage("");
    const formData = new FormData();
    formData.append("file", selectedDisclaimerUS);
    try {
      const res = await fetch("https://sitworldstat.link/api/upload_disclaimer_us", {
        method: "POST",
        body: formData,
      });
      if (!res.ok) throw new Error("Ошибка загрузки файла");
      const data = await res.json();
      setDisclaimerUS(data);
      setDisclaimerUSMessage("Файл успешно загружен");
    } catch (err) {
      console.error(err);
      setDisclaimerUSMessage("Ошибка при загрузке файла");
    }
  };

  const handleDisclaimerUSUpdate = async () => {
    if (!selectedDisclaimerUS) {
      setDisclaimerUSMessage("Пожалуйста, выберите файл для обновления");
      return;
    }
    if (!disclaimerUS || !disclaimerUS.id) {
      setDisclaimerUSMessage("Нет существующей записи для обновления");
      return;
    }
    setDisclaimerUSMessage("");
    const formData = new FormData();
    formData.append("file", selectedDisclaimerUS);
    try {
      const res = await fetch(`https://sitworldstat.link/api/upload_disclaimer_us/${disclaimerUS.id}`, {
        method: "PUT",
        body: formData,
      });
      if (!res.ok) throw new Error("Ошибка обновления файла");
      const data = await res.json();
      setDisclaimerUS(data);
      setDisclaimerUSMessage("Файл успешно обновлен");
    } catch (err) {
      console.error(err);
      setDisclaimerUSMessage("Ошибка при обновлении файла");
    }
  };

  /** -------------------- Устав фонда -------------------- **/
  const [statuteInfo, setStatuteInfo] = useState(null);
  const [selectedStatute, setSelectedStatute] = useState(null);
  const [statuteMessage, setStatuteMessage] = useState("");

  const fetchLatestStatute = async () => {
    try {
      const res = await fetch("https://sitworldstat.link/api/latest_statute");
      if (res.status === 404) {
        setStatuteInfo(null);
      } else {
        const data = await res.json();
        setStatuteInfo(data);
      }
    } catch (err) {
      console.error("Ошибка получения устава:", err);
    }
  };

  useEffect(() => {
    fetchLatestStatute();
  }, []);

  const onStatuteFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedStatute(e.target.files[0]);
    }
  };

  const handleStatuteUpload = async () => {
    if (!selectedStatute) {
      setStatuteMessage("Пожалуйста, выберите файл для загрузки");
      return;
    }
    setStatuteMessage("");
    const formData = new FormData();
    formData.append("file", selectedStatute);
    try {
      const res = await fetch("https://sitworldstat.link/api/upload_statute", {
        method: "POST",
        body: formData,
      });
      if (!res.ok) throw new Error("Ошибка загрузки файла");
      const data = await res.json();
      setStatuteInfo(data);
      setStatuteMessage("Файл успешно загружен");
    } catch (err) {
      console.error(err);
      setStatuteMessage("Ошибка при загрузке файла");
    }
  };

  const handleStatuteUpdate = async () => {
    if (!selectedStatute) {
      setStatuteMessage("Пожалуйста, выберите файл для обновления");
      return;
    }
    if (!statuteInfo || !statuteInfo.id) {
      setStatuteMessage("Нет существующей записи для обновления");
      return;
    }
    setStatuteMessage("");
    const formData = new FormData();
    formData.append("file", selectedStatute);
    try {
      const res = await fetch(`https://sitworldstat.link/api/upload_statute/${statuteInfo.id}`, {
        method: "PUT",
        body: formData,
      });
      if (!res.ok) throw new Error("Ошибка обновления файла");
      const data = await res.json();
      setStatuteInfo(data);
      setStatuteMessage("Файл успешно обновлен");
    } catch (err) {
      console.error(err);
      setStatuteMessage("Ошибка при обновлении файла");
    }
  };

  const [walletInfo, setWalletInfo] = useState(null);
  const [walletMessage, setWalletMessage] = useState("");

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
      setWalletMessage("Ошибка получения данных");
    }
  };

  useEffect(() => {
    fetchLatestWallet();
  }, []);

  return (
    <div className="mt-8 space-y-8">
      <div className="bg-white p-6 rounded-md shadow">
        <h2 className="text-2xl font-bold mb-4">Политика конфиденциальности</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border p-4 rounded-md">
            <h3 className="text-xl font-semibold mb-2">RU</h3>
            {privacyRU ? (
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="font-medium">{privacyRU.filename}</span>
                  <span className="text-sm text-gray-500">
                    Обновлено: {new Date(privacyRU.uploaded_at).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <a
                    href={`https://sitworldstat.link/api/download_privacy_ru/${privacyRU.id}`}
                    className="px-4 py-2 bg-green-600 text-white rounded"
                    download
                  >
                    Скачать
                  </a>
                  <input type="file" accept="application/pdf" onChange={onPrivacyRUFileChange} className="block" />
                  <button onClick={handlePrivacyRUUpdate} className="px-4 py-2 bg-blue-600 text-white rounded">
                    Обновить
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-4 items-center">
                <span className="font-medium">Файл не загружен (RU)</span>
                <div className="flex items-center gap-4">
                  <input type="file" accept="application/pdf" onChange={onPrivacyRUFileChange} className="block" />
                  <button onClick={handlePrivacyRUUpload} className="px-4 py-2 bg-blue-600 text-white rounded">
                    Загрузить файл
                  </button>
                </div>
              </div>
            )}
          </div>
          <div className="border p-4 rounded-md">
            <h3 className="text-xl font-semibold mb-2">US</h3>
            {privacyUS ? (
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="font-medium">{privacyUS.filename}</span>
                  <span className="text-sm text-gray-500">
                    Updated: {new Date(privacyUS.uploaded_at).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <a
                    href={`https://sitworldstat.link/api/download_privacy_us/${privacyUS.id}`}
                    className="px-4 py-2 bg-green-600 text-white rounded"
                    download
                  >
                    Download
                  </a>
                  <input type="file" accept="application/pdf" onChange={onPrivacyUSFileChange} className="block" />
                  <button onClick={handlePrivacyUSUpdate} className="px-4 py-2 bg-blue-600 text-white rounded">
                    Update
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-4 items-center">
                <span className="font-medium">File not uploaded (US)</span>
                <div className="flex items-center gap-4">
                  <input type="file" accept="application/pdf" onChange={onPrivacyUSFileChange} className="block" />
                  <button onClick={handlePrivacyUSUpload} className="px-4 py-2 bg-blue-600 text-white rounded">
                    Upload
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-md shadow">
        <h2 className="text-2xl font-bold mb-4">Условия использования</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border p-4 rounded-md">
            <h3 className="text-xl font-semibold mb-2">RU</h3>
            {termsRU ? (
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="font-medium">{termsRU.filename}</span>
                  <span className="text-sm text-gray-500">
                    Обновлено: {new Date(termsRU.uploaded_at).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <a
                    href={`https://sitworldstat.link/api/download_terms_ru/${termsRU.id}`}
                    className="px-4 py-2 bg-green-600 text-white rounded"
                    download
                  >
                    Скачать
                  </a>
                  <input type="file" accept="application/pdf" onChange={e => {
                    if (e.target.files && e.target.files[0]) {
                      setSelectedTermsRU(e.target.files[0]);
                    }
                  }} className="block" />
                  <button onClick={handleTermsRUUpdate} className="px-4 py-2 bg-blue-600 text-white rounded">
                    Обновить
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-4 items-center">
                <span className="font-medium">Файл не загружен (RU)</span>
                <div className="flex items-center gap-4">
                  <input type="file" accept="application/pdf" onChange={e => {
                    if (e.target.files && e.target.files[0]) {
                      setSelectedTermsRU(e.target.files[0]);
                    }
                  }} className="block" />
                  <button onClick={handleTermsRUUpload} className="px-4 py-2 bg-blue-600 text-white rounded">
                    Загрузить файл
                  </button>
                </div>
              </div>
            )}
          </div>
          <div className="border p-4 rounded-md">
            <h3 className="text-xl font-semibold mb-2">US</h3>
            {termsUS ? (
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="font-medium">{termsUS.filename}</span>
                  <span className="text-sm text-gray-500">
                    Updated: {new Date(termsUS.uploaded_at).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <a
                    href={`https://sitworldstat.link/api/download_terms_us/${termsUS.id}`}
                    className="px-4 py-2 bg-green-600 text-white rounded"
                    download
                  >
                    Download
                  </a>
                  <input type="file" accept="application/pdf" onChange={e => {
                    if (e.target.files && e.target.files[0]) {
                      setSelectedTermsUS(e.target.files[0]);
                    }
                  }} className="block" />
                  <button onClick={handleTermsUSUpdate} className="px-4 py-2 bg-blue-600 text-white rounded">
                    Update
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-4 items-center">
                <span className="font-medium">File not uploaded (US)</span>
                <div className="flex items-center gap-4">
                  <input type="file" accept="application/pdf" onChange={e => {
                    if (e.target.files && e.target.files[0]) {
                      setSelectedTermsUS(e.target.files[0]);
                    }
                  }} className="block" />
                  <button onClick={handleTermsUSUpload} className="px-4 py-2 bg-blue-600 text-white rounded">
                    Upload
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-md shadow">
        <h2 className="text-2xl font-bold mb-4">Отказ от ответственности</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border p-4 rounded-md">
            <h3 className="text-xl font-semibold mb-2">RU</h3>
            {disclaimerRU ? (
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="font-medium">{disclaimerRU.filename}</span>
                  <span className="text-sm text-gray-500">
                    Обновлено: {new Date(disclaimerRU.uploaded_at).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <a
                    href={`https://sitworldstat.link/api/download_disclaimer_ru/${disclaimerRU.id}`}
                    className="px-4 py-2 bg-green-600 text-white rounded"
                    download
                  >
                    Скачать файл
                  </a>
                  <input type="file" accept="application/pdf" onChange={e => {
                    if(e.target.files && e.target.files[0]) {
                      setSelectedDisclaimerRU(e.target.files[0]);
                    }
                  }} className="block" />
                  <button onClick={handleDisclaimerRUUpdate} className="px-4 py-2 bg-blue-600 text-white rounded">
                    Обновить
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-4 items-center">
                <span className="font-medium">Файл не загружен (RU)</span>
                <div className="flex items-center gap-4">
                  <input type="file" accept="application/pdf" onChange={e => {
                    if(e.target.files && e.target.files[0]) {
                      setSelectedDisclaimerRU(e.target.files[0]);
                    }
                  }} className="block" />
                  <button onClick={handleDisclaimerRUUpload} className="px-4 py-2 bg-blue-600 text-white rounded">
                    Загрузить файл
                  </button>
                </div>
              </div>
            )}
          </div>
          <div className="border p-4 rounded-md">
            <h3 className="text-xl font-semibold mb-2">US</h3>
            {disclaimerUS ? (
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="font-medium">{disclaimerUS.filename}</span>
                  <span className="text-sm text-gray-500">
                    Updated: {new Date(disclaimerUS.uploaded_at).toLocaleDateString()}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <a
                    href={`https://sitworldstat.link/api/download_disclaimer_us/${disclaimerUS.id}`}
                    className="px-4 py-2 bg-green-600 text-white rounded"
                    download
                  >
                    Download
                  </a>
                  <input type="file" accept="application/pdf" onChange={e => {
                    if(e.target.files && e.target.files[0]) {
                      setSelectedDisclaimerUS(e.target.files[0]);
                    }
                  }} className="block" />
                  <button onClick={handleDisclaimerUSUpdate} className="px-4 py-2 bg-blue-600 text-white rounded">
                    Update
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-4 items-center">
                <span className="font-medium">File not uploaded (US)</span>
                <div className="flex items-center gap-4">
                  <input type="file" accept="application/pdf" onChange={e => {
                    if(e.target.files && e.target.files[0]) {
                      setSelectedDisclaimerUS(e.target.files[0]);
                    }
                  }} className="block" />
                  <button onClick={handleDisclaimerUSUpload} className="px-4 py-2 bg-blue-600 text-white rounded">
                    Upload
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-md shadow">
        <h2 className="text-2xl font-bold mb-4">Устав инвестиционного фонда</h2>
        {statuteInfo ? (
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="font-medium">{statuteInfo.filename}</span>
              <span className="text-sm text-gray-500">
                Последнее обновление: {new Date(statuteInfo.uploaded_at).toLocaleDateString()}
              </span>
            </div>
            <div className="flex items-center gap-4">
              <a
                href={`https://sitworldstat.link/api/download_statute/${statuteInfo.id}`}
                className="px-4 py-2 bg-green-600 text-white rounded"
                download
              >
                Скачать файл
              </a>
              <input type="file" accept="application/pdf" onChange={onStatuteFileChange} className="block" />
              <button onClick={handleStatuteUpdate} className="px-4 py-2 bg-blue-600 text-white rounded">
                Обновить
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-4 items-center">
            <span className="font-medium">Файл не загружен</span>
            <div className="flex items-center gap-4">
              <input type="file" accept="application/pdf" onChange={onStatuteFileChange} className="block" />
              <button onClick={handleStatuteUpload} className="px-4 py-2 bg-blue-600 text-white rounded">
                Загрузить файл
              </button>
            </div>
          </div>
        )}
        {statuteMessage && (
          <div className="mt-4 text-center">
            <p className={statuteMessage.includes("Ошибка") ? "text-red-500" : "text-green-500"}>
              {statuteMessage}
            </p>
          </div>
        )}
      </div>

      <div className="bg-white p-6 rounded-md shadow">
        <h2 className="text-2xl font-bold mb-4">Кошелек iFEHU</h2>
        {walletInfo ? (
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="font-medium">{walletInfo.filename}</span>
              <span className="text-sm text-gray-500">
                Последнее обновление: {new Date(walletInfo.uploaded_at).toLocaleDateString()}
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
              <button onClick={fetchLatestWallet} className="px-4 py-2 bg-blue-600 text-white rounded">
                Обновить информацию
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-4 items-center">
            <span className="font-medium">Файл не загружен</span>
            <button onClick={fetchLatestWallet} className="px-4 py-2 bg-blue-600 text-white rounded">
              Обновить информацию
            </button>
          </div>
        )}
        {walletMessage && (
          <div className="mt-4 text-center">
            <p className="text-red-500">{walletMessage}</p>
          </div>
        )}
      </div>

      <div className="bg-white p-6 rounded-md shadow">
        <h2 className="text-2xl font-bold mb-4">Контакты и ссылки</h2>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-medium">Наш Телеграм</span>
            <span className="text-gray-600">@ITSystemadm</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-medium">Наша почта</span>
            <span className="text-gray-600">
              <a href="mailto:daoitscom@gmail.com">daoitscom@gmail.com</a>
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-medium">Telegram канал DAO ITS</span>
            <span className="text-gray-600">
              <a href="https://t.me/daoitscom">https://t.me/daoitscom</a>
            </span>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-md shadow">
        <h2 className="text-2xl font-bold mb-4">Новости</h2>
        <NewsManager />
      </div>
    </div>
  );
};

export default SettingsPage;
