import React from "react";
import { assets, dummyEducatorData } from "../../assets/assets";
import { UserButton, useUser } from "@clerk/react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const educatorData = dummyEducatorData;
  const { user } = useUser();

  const displayName = user ? user.fullName : "Developers";

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-gray-900 shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 transition-opacity hover:opacity-80"
        >
          <img
            src={assets.logo}
            alt="logo"
            className="h-9 w-auto sm:h-10 lg:h-11"
          />
        </Link>

        {/* Right side: greeting + user button */}
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="hidden text-right leading-tight sm:block">
            <p className="text-xs font-medium text-slate-500">Welcome back</p>
            <p className="text-sm font-semibold text-slate-800">
              Hi! {displayName}
            </p>
          </div>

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
              className="h-9 w-9 rounded-full object-cover ring-2 ring-slate-200 sm:h-10 sm:w-10"
            />
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
