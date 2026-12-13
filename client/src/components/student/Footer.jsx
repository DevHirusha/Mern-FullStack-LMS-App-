import React from "react";
import { Link } from "react-router-dom";
import {
  FaRegCopyright,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaGithub,
  FaEnvelope,
  FaPhone,
  FaLocationDot,
  FaArrowRight,
  FaHeart,
} from "react-icons/fa6";
import { assets } from "../../assets/assets";

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-gray-300">
      {/* Main Footer */}
      <div className="mx-auto max-w-[1280px] px-6 py-16 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {/* Brand */}
          <div>
            <Link to="/" className="mb-5 inline-flex items-center gap-3">
              <img
                src={assets.logo}
                alt="Hiru Learn Logo"
                className="h-12 w-auto object-contain"
              />
            </Link>

            <p className="max-w-xs text-sm leading-7 text-gray-400">
              Empowering learners with quality education, expert-led courses,
              and practical skills to build a brighter future.
            </p>

            {/* Social Media */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href="#"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-800 text-gray-300 transition-all hover:-translate-y-1 hover:bg-green-600 hover:text-white"
              >
                <FaFacebookF />
              </a>

              <a
                href="#"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-800 text-gray-300 transition-all hover:-translate-y-1 hover:bg-green-600 hover:text-white"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-800 text-gray-300 transition-all hover:-translate-y-1 hover:bg-green-600 hover:text-white"
              >
                <FaLinkedinIn />
              </a>

              <a
                href="#"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-800 text-gray-300 transition-all hover:-translate-y-1 hover:bg-green-600 hover:text-white"
              >
                <FaGithub />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-lg font-bold text-white">Quick Links</h3>

            <ul className="space-y-4 text-sm">
              <li>
                <Link to="/" className="transition-colors hover:text-green-500">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/course-list"
                  className="transition-colors hover:text-green-500"
                >
                  All Courses
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="transition-colors hover:text-green-500"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/success-stories"
                  className="transition-colors hover:text-green-500"
                >
                  Success Stories
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="transition-colors hover:text-green-500"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Courses */}
          <div>
            <h3 className="mb-6 text-lg font-bold text-white">
              Popular Courses
            </h3>

            <ul className="space-y-4 text-sm">
              <li>
                <Link
                  to="/course-list"
                  className="transition-colors hover:text-green-500"
                >
                  Web Development
                </Link>
              </li>
              <li>
                <Link
                  to="/course-list"
                  className="transition-colors hover:text-green-500"
                >
                  Python Programming
                </Link>
              </li>
              <li>
                <Link
                  to="/course-list"
                  className="transition-colors hover:text-green-500"
                >
                  Java Programming
                </Link>
              </li>
              <li>
                <Link
                  to="/course-list"
                  className="transition-colors hover:text-green-500"
                >
                  Database Management
                </Link>
              </li>
              <li>
                <Link
                  to="/course-list"
                  className="transition-colors hover:text-green-500"
                >
                  UI/UX Design
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 text-lg font-bold text-white">Get In Touch</h3>

            <ul className="space-y-5 text-sm">
              <li className="flex items-start gap-3">
                <FaEnvelope className="mt-1 text-lg text-green-500" />
                <span>support@hirulearn.com</span>
              </li>

              <li className="flex items-start gap-3">
                <FaPhone className="mt-1 text-lg text-green-500" />
                <span>+94 70 650 8048</span>
              </li>

              <li className="flex items-start gap-3">
                <FaLocationDot className="mt-1 text-lg text-green-500" />
                <span>Sri Lanka</span>
              </li>
            </ul>

            <Link
              to="/contact"
              className="mt-7 inline-flex items-center gap-2 font-semibold text-green-500 transition-all hover:gap-4"
            >
              Contact Us <FaArrowRight />
            </Link>
          </div>
        </div>

        {/* Divider */}
        <div className="my-12 border-t border-gray-800"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-5 text-center sm:flex-row">
          <p className="flex items-center gap-1.5 text-sm text-gray-500">
            <FaRegCopyright className="text-xs" />
            {new Date().getFullYear()} Hiru Learn. All rights reserved.
          </p>

          <p className="flex items-center gap-2 text-sm text-gray-500">
            Designed & Developed with
            <FaHeart className="text-red-500" />
            by <span className="font-semibold text-white">Hirusha Dilshan</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
