import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import reload from "../../public/assets/reload.png";
import edit from "../../public/assets/edit.png";
import sms from "../../public/assets/sms.png";
import smsblack from "../../public/assets/smsblack.png";
import star from "../../public/assets/star.png";
import bluestar from "../../public/assets/bluestar.png";
import SettingsSection from "./SettingsSection";

const MainComp = () => {
  const [coinsSell, setCoinsSell] = useState(null);
  const [fund, setFund] = useState(null);
  const [assets, setAssets] = useState(null);
  const [usdRate, setUsdRate] = useState(null);
  const [usersCount, setUsersCount] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [newFund, setNewFund] = useState("");
  const [newCoinsSell, setNewCoinsSell] = useState("");
  const [newAssets, setNewAssets] = useState(""); 
  const [postMessage, setPostMessage] = useState("");

  const fetchData = async () => {
    try {
      setLoading(true);

      const resCoins = await fetch("https://sitworldstat.link/api/latest_coins_sell");
      const dataCoins = await resCoins.json();
      setCoinsSell(dataCoins.latest_coins_sell);

      const resFund = await fetch("https://sitworldstat.link/api/latest_fund");
      const dataFund = await resFund.json();
      setFund(dataFund.latest_fund);

      const resAssets = await fetch("https://sitworldstat.link/api/latest_assets");
      const dataAssets = await resAssets.json();
      setAssets(dataAssets.latest_assets);

      const resUsd = await fetch("https://sitworldstat.link/api/latest_usd_rate");
      const dataUsd = await resUsd.json();
      setUsdRate(dataUsd.latest_usd);

      const resUsers = await fetch("https://ifehuadmwallet.link/wallet-api/api/users-count");
      const dataUsers = await resUsers.json();
      setUsersCount(dataUsers.usersCount);

      setLoading(false);
    } catch (err) {
      console.error("Ошибка загрузки данных:", err);
      setError("Ошибка загрузки данных");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handlePost = async () => {
    setPostMessage("");
    try {
      const res = await fetch("https://sitworldstat.link/api/handle_market", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fund: parseFloat(newFund),
          coins_sell: parseInt(newCoinsSell),
          assets: parseFloat(newAssets), 
        }),
      });
      if (!res.ok) {
        throw new Error("Ошибка добавления записи");
      }
      setPostMessage("Запись успешно добавлена");
      fetchData();
    } catch (err) {
      console.error(err);
      setPostMessage("Ошибка при добавлении записи");
    }
  };

  return (
    <div className="flex flex-1">
      <div className="w-80 bg-[#F1F6FF] py-4 px-6 space-y-4">
        <div className="flex items-center gap-4 bg-blue-600 text-white h-14 px-4 rounded-md cursor-pointer">
          <img src={edit} alt="Редактировать" className="h-6 w-6" />
          <button className="text-base">Создать</button>
        </div>
        <NavLink
          to="/main"
          className={({ isActive }) =>
            `flex items-center gap-4 h-14 px-4 rounded-md transition-colors ${
              isActive ? "text-blue-600" : "text-gray-800"
            }`
          }
        >
          {({ isActive }) => (
            <>
              <img src={isActive ? sms : smsblack} alt="SMS" className="h-6 w-6" />
              <button className="text-base">iFEHU фонд</button>
            </>
          )}
        </NavLink>
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `flex items-center gap-4 h-14 px-4 rounded-md transition-colors ${
              isActive ? "text-blue-600" : "text-gray-800"
            }`
          }
        >
          {({ isActive }) => (
            <>
              <img src={isActive ? bluestar : star} alt="DAO ITS" className="h-6 w-6" />
              <button className="text-base">DAO ITS</button>
            </>
          )}
        </NavLink>
      </div>

      <div className="flex-1 p-4 overflow-auto space-y-8">
        <div className="bg-white p-6 rounded-md shadow">
          <h1 className="text-xl font-semibold mb-6">iFEHU фонд</h1>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <span className="w-64 font-medium">Полученные данные монет в обороте</span>
              <span className="border border-gray-300 h-12 flex-1 rounded px-3 flex items-center">
                {loading ? "Загрузка..." : coinsSell ?? "Нет данных"}
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className="w-64 font-medium">Объем фонда в $ USD</span>
              <span className="border border-gray-300 h-12 flex-1 rounded px-3 flex items-center">
                {loading ? "Загрузка..." : fund ?? "Нет данных"}
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className="w-64 font-medium">Наши активы</span>
              <span className="border border-gray-300 h-12 flex-1 rounded px-3 flex items-center">
                {loading ? "Загрузка..." : assets ?? "Нет данных"}
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className="w-64 font-medium">
                Расчетные данные стоимости iFEHU
              </span>
              <span className="border border-gray-300 h-12 flex-1 rounded px-3 flex items-center">
                {loading ? "Загрузка..." : usdRate ?? "Нет данных"}
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className="w-64 font-medium">
                Зарегистрировано пользователей
              </span>
              <span className="border border-gray-300 h-12 flex-1 rounded px-3 flex items-center">
                {loading ? "Загрузка..." : usersCount ?? "Нет данных"}
              </span>
            </div>
            <div className="flex flex-col gap-4">
              <span className="w-64 font-medium">Добавить новую запись</span>
              <div className="flex flex-col space-y-4">
                <input
                  type="number"
                  placeholder="Новый объем фонда ($)"
                  value={newFund}
                  onChange={(e) => setNewFund(e.target.value)}
                  className="border border-gray-300 h-12 w-full rounded px-3"
                />
                <input
                  type="number"
                  placeholder="Новые монеты в обороте"
                  value={newCoinsSell}
                  onChange={(e) => setNewCoinsSell(e.target.value)}
                  className="border border-gray-300 h-12 w-full rounded px-3"
                />
                <input
                  type="number"
                  placeholder="Новые активы"
                  value={newAssets}
                  onChange={(e) => setNewAssets(e.target.value)}
                  className="border border-gray-300 h-12 w-full rounded px-3"
                />
                <button
                  onClick={handlePost}
                  className="h-12 w-full bg-blue-600 text-white rounded"
                >
                  Добавить запись
                </button>
                {postMessage && (
                  <p
                    className={
                      postMessage.includes("Ошибка")
                        ? "text-red-500"
                        : "text-green-500"
                    }
                  >
                    {postMessage}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <SettingsSection />
        </div>
      </div>
    </div>
  );
};

export default MainComp;
