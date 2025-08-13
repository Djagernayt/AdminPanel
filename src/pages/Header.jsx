import React from "react";
import header_logo from "../../public/assets/header_logo.png";
import theme from "../../public/assets/theme.png";
import search from "../../public/assets/search.png";
import filter from "../../public/assets/filter.png";

const Header = () => {
  return (
    <header className="flex items-center justify-between h-20 px-6 bg-white shadow">
      <div className="flex items-center gap-2">
        <img src={header_logo} alt="Логотип" className="h-10 w-auto" />
        <h1 className="text-2xl font-medium">
          <span className="text-blue-600">Админпанель</span>
        </h1>
      </div>
      <div className="flex items-center gap-4">
        <img src={theme} alt="Тема" className="h-8 w-8 cursor-pointer" />
        <div className="flex items-center border border-gray-300 rounded-md h-12 w-72 px-3">
          <img src={search} alt="Поиск" className="w-5 h-5 mr-2" />
          <input
            type="text"
            placeholder="Поиск"
            className="flex-1 outline-none"
          />
          <img src={filter} alt="Фильтр" className="w-5 h-5 ml-2" />
        </div>
      </div>
    </header>
  );
};

export default Header;
