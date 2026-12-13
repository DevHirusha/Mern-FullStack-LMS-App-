import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AppContext } from "../../context/AppContext";
import CourceCard from "./CourceCard";

const CourceSection = () => {
  const { allCourse } = useContext(AppContext);

  return (
    <section className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-16 py-16">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          Learn from the <span className="text-green-600">best</span>
        </h2>

        <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
          Discover high-quality courses taught by industry experts. Develop new
          skills and achieve your career goals.
        </p>
      </div>

      <div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 px-4 md:px-0 my-10 md:my-16 gap-5 lg:gap-6">
          {allCourse.slice(0, 4).map((course, index) => (
            <CourceCard key={index} course={course} />
          ))}
        </div>
      </div>

      <div className="text-center mt-10">
        <Link
          to="/course-list"
          onClick={() => window.scrollTo(0, 0)}
          className="inline-block border border-green-600 text-green-600 hover:bg-green-600 hover:text-white px-8 py-3 rounded-lg transition-all"
        >
          Show All Courses
        </Link>
      </div>
    </section>
  );
};

export default CourceSection;
