import React, { useContext } from "react";
import { assets } from "../../assets/assets";
import { Link, useLocation } from "react-router-dom";
import { FaArrowRight, FaBars } from "react-icons/fa6";
import { useClerk, UserButton, useUser } from "@clerk/react";
import { AppContext } from "../../context/AppContext";

const Navbar = () => {
  const location = useLocation();
  const { navigate, isEducator } = useContext(AppContext);

  const isCourseListPage = location.pathname.includes("/course-list");

  const { openSignIn } = useClerk();
  const { user, isLoaded } = useUser();

  return (
    <nav
      className={`sticky top-0 z-50 w-full border-b border-green-100 transition-all duration-300 ${
        isCourseListPage ? "bg-white" : "bg-green-50/90 backdrop-blur-lg"
      }`}
    >
      <div className="flex items-center justify-between px-4 sm:px-10 md:px-14 lg:px-36 py-4">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img
            src={assets.logo}
            alt="Hiru Learn"
            className="w-32 lg:w-40 object-contain cursor-pointer"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
          {user && (
            <>
              <button
                onClick={() => {
                  navigate("/educator");
                }}
                className="hover:text-green-700 transition-colors duration-300"
              >
                {isEducator ? "Educator DashBoard" : "Become Educator"}
              </button>

              <Link
                to="/my-enrollments"
                className="hover:text-green-700 transition-colors duration-300"
              >
                My Enrollments
              </Link>
            </>
          )}

          <Link
            to="/course-list"
            className="hover:text-green-700 transition-colors duration-300"
          >
            Explore Courses
          </Link>

          {isLoaded &&
            (user ? (
              <UserButton />
            ) : (
              <button
                onClick={() => openSignIn()}
                className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-2.5 rounded-full transition-all duration-300 shadow-md shadow-green-200 hover:shadow-lg hover:-translate-y-0.5"
              >
                Create Account
                <FaArrowRight className="text-xs" />
              </button>
            ))}
        </div>

        {/* Mobile Menu Icon */}
        <button
          className="md:hidden text-green-700 text-xl"
          aria-label="Open menu"
        >
          <FaBars />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
