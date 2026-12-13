import { assets } from "../../assets/assets";
import React from "react";
import {
  FaGraduationCap,
  FaArrowRight,
  FaPlay,
  FaCertificate,
  FaLaptop,
  FaChartLine,
  FaUsers,
  FaStar,
  FaBookOpen,
  FaTrophy,
} from "react-icons/fa6";

const Hero = () => {
  const features = [
    {
      icon: <FaPlay />,
      title: "Expert",
      subtitle: "Courses",
    },
    {
      icon: <FaCertificate />,
      title: "Certificate",
      subtitle: "Provided",
    },
    {
      icon: <FaLaptop />,
      title: "Learn",
      subtitle: "Anywhere",
    },
    {
      icon: <FaChartLine />,
      title: "Build Your",
      subtitle: "Career",
    },
  ];

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-white via-green-50 to-emerald-100">
      {/* Background Decorations */}
      <div className="absolute -top-32 -right-20 h-96 w-96 rounded-full bg-green-300/20 blur-3xl" />
      <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-emerald-300/20 blur-3xl" />

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 pt-12 pb-16 lg:pt-16 lg:pb-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-10">
          {/* Left Content */}
          <div className="relative z-10 text-center lg:text-left">
            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-green-200 bg-white/80 px-5 py-2.5 text-sm font-semibold text-green-700 shadow-sm backdrop-blur-sm">
              <FaGraduationCap className="text-lg" />
              Your Online Learning Partner
            </div>

            {/* Heading */}
            <h1 className="text-4xl font-extrabold leading-[1.15] tracking-tight text-gray-900 sm:text-5xl md:text-6xl lg:text-[64px]">
              Learn Today,
              <span className="mt-2 block bg-gradient-to-r from-green-600 to-emerald-500 bg-clip-text text-transparent">
                Grow Tomorrow.
              </span>
            </h1>

            {/* Description */}
            <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-gray-600 sm:text-lg lg:mx-0">
              Discover world-class courses, develop in-demand skills, and unlock
              your potential with expert-led learning. Start your journey
              towards a brighter future with Hiru Learn.
            </p>

            {/* Features */}
            <div className="mx-auto mt-9 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4 lg:mx-0">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="group flex flex-col items-center gap-3 rounded-2xl border border-green-100 bg-white/80 p-4 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-green-300 hover:shadow-lg hover:shadow-green-100"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-xl text-green-600 transition-colors duration-300 group-hover:bg-green-600 group-hover:text-white">
                    {feature.icon}
                  </span>

                  <span className="text-center text-xs font-semibold leading-5 text-gray-700 sm:text-sm">
                    {feature.title}
                    <br />
                    {feature.subtitle}
                  </span>
                </div>
              ))}
            </div>

            {/* Buttons */}
            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
              <a
                href="/course-list"
                className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-green-600 px-8 py-4 font-semibold text-white shadow-lg shadow-green-200 transition-all duration-300 hover:-translate-y-1 hover:bg-green-700 hover:shadow-xl sm:w-auto"
              >
                Explore Courses
                <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <button className="flex items-center gap-3 rounded-full px-5 py-3 font-semibold text-gray-700 transition-colors duration-300 hover:text-green-600">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-green-600 bg-white text-green-600 shadow-sm transition-all duration-300 hover:bg-green-600 hover:text-white">
                  <FaPlay className="ml-1 text-sm" />
                </span>
                Watch Video
              </button>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative mx-auto flex w-full max-w-[600px] items-center justify-center lg:justify-end">
            {/* Image Background */}
            <div className="absolute h-[75%] w-[75%] rounded-full bg-gradient-to-br from-green-200/70 to-emerald-300/30 blur-2xl" />

            <div className="relative z-10 w-full">
              <img
                src={assets.hero_student}
                alt="Student learning online with Hiru Learn"
                className="mx-auto w-full max-w-[550px] object-contain drop-shadow-2xl"
              />
            </div>

            {/* Floating Graduation Card */}
            <div className="absolute left-0 top-[15%] z-20 flex h-16 w-16 items-center justify-center rounded-2xl border border-green-100 bg-white shadow-xl sm:left-2 sm:h-20 sm:w-20">
              <FaGraduationCap className="text-3xl text-green-600 sm:text-4xl" />
            </div>

            {/* Floating Book Card */}
            <div className="absolute right-0 top-[35%] z-20 flex h-14 w-14 items-center justify-center rounded-2xl border border-green-100 bg-white shadow-xl sm:right-0 sm:h-20 sm:w-20">
              <FaBookOpen className="text-2xl text-green-600 sm:text-4xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
