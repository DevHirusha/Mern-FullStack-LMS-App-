import { NavLink } from "react-router-dom";
import { assets } from "../../assets/assets";
import { AppContext } from "../../context/AppContext";
import React, { useContext } from "react";

const Sidebar = () => {
  const { isEducator } = useContext(AppContext);

  const menuItems = [
    { name: "Dashboard", path: "/educator", icon: assets.home_icon },
    { name: "Add Course", path: "/educator/add-course", icon: assets.add_icon },
    {
      name: "My Course",
      path: "/educator/my-course",
      icon: assets.my_course_icon,
    },
    {
      name: "Student Enrolled",
      path: "/educator/student-enrolled",
      icon: assets.person_tick_icon,
    },
  ];

  if (!isEducator) return null;

  return (
    <aside className="flex h-full w-64 flex-col border-r border-gray-800 border-b border-gray-800 bg-white">
      {/* Section label */}
      <div className="px-6 pb-2 pt-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Menu
        </p>
      </div>

      {/* Menu items */}
      <nav className="flex-1 space-y-1 px-3 pb-6">
        {menuItems.map((item, index) => (
          <NavLink
            key={index}
            to={item.path}
            end={item.path === "/educator"} // only exact match for Dashboard
            className={({ isActive }) =>
              [
                "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-white-200 text-green-600 shadow-sm"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
              ].join(" ")
            }
          >
            {({ isActive }) => (
              <>
                <img
                  src={item.icon}
                  alt={item.name}
                  className={[
                    "h-5 w-5 shrink-0 transition-all duration-200",
                    isActive
                      ? "opacity-100"
                      : "opacity-70 group-hover:opacity-100",
                  ].join(" ")}
                />
                <span className="truncate">{item.name}</span>

                {/* Active indicator bar */}
                {isActive && (
                  <span className="ml-auto h-1.5 w-1.5 rounded-full bg-green-500" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
