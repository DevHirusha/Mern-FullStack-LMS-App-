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
} from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-indigo-900 bg-slate-950">
      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <img src={assets.logo} alt="Hiru Learn" className="h-10 w-auto" />
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Empowering educators to create, manage, and deliver world-class
              learning experiences.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href="#"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700 bg-slate-800 text-slate-300 transition-all duration-200 hover:-translate-y-1 hover:border-indigo-500 hover:bg-indigo-600 hover:text-white"
              >
                <FaFacebookF className="text-sm" />
              </a>

              <a
                href="#"
                aria-label="Twitter"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700 bg-slate-800 text-slate-300 transition-all duration-200 hover:-translate-y-1 hover:border-blue-500 hover:bg-blue-600 hover:text-white"
              >
                <FaTwitter className="text-sm" />
              </a>

              <a
                href="#"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700 bg-slate-800 text-slate-300 transition-all duration-200 hover:-translate-y-1 hover:border-indigo-500 hover:bg-indigo-600 hover:text-white"
              >
                <FaLinkedinIn className="text-sm" />
              </a>

              <a
                href="#"
                aria-label="YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700 bg-slate-800 text-slate-300 transition-all duration-200 hover:-translate-y-1 hover:border-violet-500 hover:bg-violet-600 hover:text-white"
              >
                <FaYoutube className="text-sm" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h4>

            <div className="mt-3 h-1 w-10 rounded-full bg-gradient-to-r from-indigo-500 to-blue-500" />

            <ul className="mt-5 space-y-3 text-sm">
              {[
                { name: "Dashboard", path: "/educator" },
                { name: "Add Course", path: "/educator/add-course" },
                { name: "My Courses", path: "/educator/my-course" },
                { name: "Students", path: "/educator/student-enrolled" },
              ].map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="inline-flex items-center text-slate-400 transition-all duration-200 hover:translate-x-1 hover:text-indigo-400"
                  >
                    <span className="mr-2 text-indigo-500">›</span>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              Resources
            </h4>

            <div className="mt-3 h-1 w-10 rounded-full bg-gradient-to-r from-blue-500 to-violet-500" />

            <ul className="mt-5 space-y-3 text-sm">
              {[
                "Help Center",
                "Teaching Guides",
                "Community",
                "Privacy Policy",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="inline-flex items-center text-slate-400 transition-all duration-200 hover:translate-x-1 hover:text-blue-400"
                  >
                    <span className="mr-2 text-blue-500">›</span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              Contact Us
            </h4>

            <div className="mt-3 h-1 w-10 rounded-full bg-gradient-to-r from-violet-500 to-indigo-500" />

            <ul className="mt-5 space-y-4 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-400">
                  <FaEnvelope />
                </div>
                <span className="pt-1">support@hirulearn.com</span>
              </li>

              <li className="flex items-start gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
                  <FaPhoneAlt />
                </div>
                <span className="pt-1">+94 70 650 8048</span>
              </li>

              <li className="flex items-start gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-500/10 text-violet-400">
                  <FaMapMarkerAlt />
                </div>
                <span className="pt-1">Colombo, Sri Lanka</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800 bg-slate-950">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {year}{" "}
            <span className="font-bold text-slate-300">Hiru Learn</span>. All
            rights reserved.
          </p>

          <div className="flex items-center gap-2">
            <FaChalkboardTeacher className="text-indigo-400" />
            <span>Built for educators</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
