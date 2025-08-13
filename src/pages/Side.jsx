import React from "react";
import { NavLink } from "react-router-dom";
import edit from "../../public/assets/edit.png";
import sms from "../../public/assets/sms.png";
import smsblack from "../../public/assets/smsblack.png";
import star from "../../public/assets/star.png";
import bluestar from "../../public/assets/bluestar.png";

const Sidebar = () => {
  console.log("[Sidebar] Рендерится Sidebar");
  return (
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
  );
};

export default Sidebar;
