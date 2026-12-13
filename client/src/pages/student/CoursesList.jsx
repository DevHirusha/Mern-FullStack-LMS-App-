
import { useParams, useNavigate } from "react-router-dom";
import SearchBar from "../../components/student/SearchBar";
import { AppContext } from "../../context/AppContext";
import React, { useContext, useEffect, useState } from "react";
import CourceCard from "../../components/student/CourceCard";
import { FaBookOpen, FaMagnifyingGlass } from "react-icons/fa6";

const CoursesList = () => {
  const { allCourse } = useContext(AppContext);
  const navigate = useNavigate();

  const { input } = useParams();
  const [filteredCourse, setFilteredCourse] = useState([]);

  useEffect(() => {
    const courses = Array.isArray(allCourse) ? allCourse : [];
    const searchInput = (input || "").trim().toLowerCase();

    const filtered = searchInput
      ? courses.filter((course) =>
          course.courseTitle?.toLowerCase().includes(searchInput)
        )
      : courses;

    setFilteredCourse(filtered);
  }, [allCourse, input]);

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Header */}
      <section className="w-full bg-gradient-to-br from-green-50 via-white to-emerald-50 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

          <div className="flex flex-col items-center justify-between gap-8 md:flex-row">

            <div className="text-center md:text-left">
              <span className="mb-3 inline-block rounded-full bg-green-100 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-green-700">
                Explore Our Courses
              </span>

              <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
                Course <span className="text-green-600">List</span>
              </h1>

              <p className="mt-3 flex items-center justify-center gap-2 text-sm text-gray-500 md:justify-start sm:text-base">
                <span
                  className="cursor-pointer font-semibold text-green-600 hover:text-green-700"
                  onClick={() => navigate("/")}
                >
                  Home
                </span>
                <span>/</span>
                <span className="font-medium text-gray-700">
                  Course List
                </span>
              </p>
            </div>

            <div className="w-full md:max-w-md lg:max-w-lg">
              <SearchBar data={input || ""} />
            </div>

          </div>
        </div>
      </section>

      {/* Course Catalogue */}
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-12">

        {/* Section Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

          <div>
            <div className="mb-2 flex items-center gap-2 text-green-600">
              <FaBookOpen />
              <span className="text-sm font-semibold uppercase tracking-wider">
                Learning Library
              </span>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
              Available <span className="text-green-600">Courses</span>
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Discover courses and improve your skills.
            </p>
          </div>

          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-green-100 bg-green-50 px-4 py-2 text-sm font-semibold text-green-700">
            <FaBookOpen />
            {filteredCourse.length} Courses Found
          </div>

        </div>

        {/* Search Result */}
        {input && (
          <div className="mb-7 flex flex-wrap items-center gap-2 text-sm text-gray-600">
            <span>Search results for:</span>
            <span className="rounded-full bg-green-100 px-3 py-1 font-semibold text-green-700">
              {input}
            </span>

            <button
              onClick={() => navigate("/course-list")}
              className="ml-1 font-semibold text-red-500 hover:text-red-600"
            >
              Clear Search
            </button>
          </div>
        )}

        {/* Course Cards */}
        {filteredCourse.length > 0 ? (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredCourse.map((course) => (
              <CourceCard
                key={course._id}
                course={course}
              />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="flex min-h-[350px] flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white px-5 text-center">

            <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-green-50 text-3xl text-green-600">
              <FaMagnifyingGlass />
            </div>

            <h3 className="text-xl font-bold text-gray-900">
              No Courses Found
            </h3>

            <p className="mt-2 max-w-md text-sm leading-6 text-gray-500">
              Sorry, we couldn't find any courses matching your search.
              Try another keyword.
            </p>

            <button
              onClick={() => navigate("/course-list")}
              className="mt-6 rounded-full bg-green-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
            >
              View All Courses
            </button>

          </div>
        )}

      </section>
    </div>
  );
};

export default CoursesList;
