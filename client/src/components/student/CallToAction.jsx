import React from "react";
import { FaArrowRight, FaGraduationCap, FaBookOpen } from "react-icons/fa6";

const CallToAction = () => {
  return (
    <div className="relative mx-5 my-16 overflow-hidden rounded-3xl bg-gradient-to-r from-green-700 via-green-600 to-emerald-500 px-6 py-16 text-center shadow-xl shadow-green-100 sm:mx-8 sm:px-12 lg:mx-auto lg:max-w-[1280px] lg:py-20">
      {/* Background Decorations */}
      <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl"></div>
      <div className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-emerald-300/20 blur-3xl"></div>

      <div className="relative z-10 mx-auto max-w-3xl">
        {/* Icon */}
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/15 text-3xl text-white shadow-lg backdrop-blur-sm">
          <FaGraduationCap />
        </div>

        {/* Heading */}
        <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
          Build Your Future with Hiru Learn
        </h1>

        {/* Description */}
        <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-green-50 sm:text-base sm:leading-8">
          Take the next step towards your future with Hiru Learn. Explore
          expert-led courses, develop in-demand skills, and turn your ambitions
          into achievements. Your success story starts here!
        </p>

        {/* Buttons */}
        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <button className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-white px-8 py-4 font-bold text-green-700 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-green-50 hover:shadow-xl sm:w-auto">
            Get Started
            <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
          </button>

          <button className="inline-flex w-full items-center justify-center gap-3 rounded-full border-2 border-white/70 bg-transparent px-8 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-green-700 sm:w-auto">
            <FaBookOpen />
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
};

export default CallToAction;
