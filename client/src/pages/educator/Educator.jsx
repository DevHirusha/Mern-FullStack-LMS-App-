import Sidebar from "../../components/educator/Sidebar";
import Navbar from "../../components/educator/Navbar";
import React from "react";
import { Outlet } from "react-router-dom";
import Footer from "../../components/educator/Footer";

const Educator = () => {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      {/* Top Navbar */}
      <Navbar />

      {/* Body: Sidebar + Content */}
      <div className="flex flex-1">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <main className="flex-1 overflow-x-hidden">
          <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            <Outlet />
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default Educator;
