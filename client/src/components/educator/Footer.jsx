import { assets } from "../../assets/assets";
import React from "react";
import {
  FaGraduationCap,
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaYoutube,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaChalkboardTeacher,
  FaBookOpen,
  FaUsers,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-slate-200 bg-white">
      {/* Main footer grid */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <img src={assets.logo} alt="Hiru Learn" className="h-10 w-auto" />
              <div>
                <p className="text-sm font-bold text-slate-800">Hiru Learn</p>
                <p className="text-xs text-slate-500">Educator Portal</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-500">
              Empowering educators to create, manage, and deliver world-class
              learning experiences.
            </p>

            {/* Socials */}
            <div className="mt-5 flex items-center gap-3">
              <a
                href="#"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-indigo-600 hover:text-white"
              >
                <FaFacebookF className="text-sm" />
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-indigo-600 hover:text-white"
              >
                <FaTwitter className="text-sm" />
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-indigo-600 hover:text-white"
              >
                <FaLinkedinIn className="text-sm" />
              </a>
              <a
                href="#"
                aria-label="YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-indigo-600 hover:text-white"
              >
                <FaYoutube className="text-sm" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-800">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { name: "Dashboard", path: "/educator" },
                { name: "Add Course", path: "/educator/add-course" },
                { name: "My Courses", path: "/educator/my-course" },
                { name: "Students", path: "/educator/student-enrolled" },
              ].map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-slate-500 transition-colors hover:text-indigo-600"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-800">
              Resources
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                "Help Center",
                "Teaching Guides",
                "Community",
                "Privacy Policy",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-slate-500 transition-colors hover:text-indigo-600"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-slate-800">
              Contact Us
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-slate-500">
              <li className="flex items-start gap-3">
                <FaEnvelope className="mt-0.5 text-indigo-500" />
                <span>support@hirulearn.com</span>
              </li>
              <li className="flex items-start gap-3">
                <FaPhoneAlt className="mt-0.5 text-indigo-500" />
                <span>+94 11 234 5678</span>
              </li>
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="mt-0.5 text-indigo-500" />
                <span>Colombo, Sri Lanka</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-4 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {year}{" "}
            <span className="font-semibold text-slate-700">Hiru Learn</span>.
            All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <FaChalkboardTeacher className="text-indigo-500" />
            <span>Built for educators</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
