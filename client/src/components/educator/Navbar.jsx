import React from "react";
import { assets, dummyEducatorData } from "../../assets/assets";
import { UserButton, useUser } from "@clerk/react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const educatorData = dummyEducatorData;
  const { user } = useUser();

  const displayName = user ? user.fullName : "Developers";

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-indigo-100 bg-white/90 shadow-sm shadow-indigo-100/40 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 transition-opacity duration-200 hover:opacity-80"
        >
          <img
            src={assets.logo}
            alt="Hiru Learn"
            className="h-9 w-auto sm:h-10 lg:h-11"
          />
        </Link>

        {/* Right Side: Greeting + User Button */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Welcome Message */}
          <div className="hidden text-right leading-tight sm:block">
            <p className="text-xs font-medium text-slate-500">Welcome back</p>

            <p className="text-sm font-bold text-slate-800">
              Hi! <span className="text-indigo-600">{displayName}</span>
            </p>
          </div>

          {/* User Profile */}
          <div className="flex items-center justify-center rounded-full border border-indigo-100 bg-indigo-50 p-0.5 shadow-sm transition-all duration-200 hover:border-indigo-300 hover:shadow-md">
            {user ? (
              <UserButton
                afterSignOutUrl="/"
                appearance={{
                  elements: {
                    avatarBox: "h-9 w-9 sm:h-10 sm:w-10",
                  },
                }}
              />
            ) : (
              <img
                src={assets.profile_img}
                alt="profile"
                className="h-9 w-9 rounded-full object-cover ring-2 ring-white sm:h-10 sm:w-10"
              />
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
