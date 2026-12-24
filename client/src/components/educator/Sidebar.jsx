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
    <aside className="flex h-full w-64 shrink-0 flex-col border-r border-indigo-100 bg-white/95 shadow-sm">
      {/* Section Label */}
      <div className="px-6 pb-3 pt-7">
        <p className="text-xs font-bold uppercase tracking-[0.15em] text-indigo-500">
          Menu
        </p>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 space-y-2 px-3 pb-6">
        {menuItems.map((item, index) => (
          <NavLink
            key={index}
            to={item.path}
            end={item.path === "/educator"}
            className={({ isActive }) =>
              [
                "group relative flex items-center gap-3 overflow-hidden rounded-xl px-3 py-3 text-sm font-semibold transition-all duration-200",
                isActive
                  ? "bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-md shadow-indigo-200"
                  : "text-slate-600 hover:bg-indigo-50 hover:text-indigo-700",
              ].join(" ")
            }
          >
            {({ isActive }) => (
              <>
                {/* Menu Icon */}
                <img
                  src={item.icon}
                  alt={item.name}
                  className={[
                    "h-5 w-5 shrink-0 transition-all duration-200",
                    isActive
                      ? "brightness-0 invert opacity-100"
                      : "opacity-70 group-hover:opacity-100",
                  ].join(" ")}
                />

                {/* Menu Name */}
                <span className="truncate">{item.name}</span>

                {/* Active Indicator */}
                {isActive && (
                  <span className="ml-auto h-2 w-2 shrink-0 rounded-full bg-white shadow-sm" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Sidebar Footer */}
      <div className="border-t border-indigo-100 px-5 py-4">
        <p className="text-xs font-medium text-slate-400">Hiru Learn</p>
        <p className="mt-1 text-[11px] text-slate-400">Educator Workspace</p>
      </div>
    </aside>
  );
};

export default Sidebar;
