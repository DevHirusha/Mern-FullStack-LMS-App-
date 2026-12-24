import Loading from "../../components/student/Loading";
import { AppContext } from "../../context/AppContext";
import React, { useContext, useEffect, useState } from "react";

import {
  FaBookOpen,
  FaUsers,
  FaWallet,
  FaGraduationCap,
  FaArrowTrendUp,
  FaCircleCheck,
  FaRegCalendar,
} from "react-icons/fa6";

const MyCourses = () => {
  const { currency, allCourse } = useContext(AppContext);
  const [course, setCourse] = useState(null);

  const fetchEducatorCourses = async () => {
    setCourse(allCourse || []);
  };

  useEffect(() => {
    fetchEducatorCourses();
  }, [allCourse]);

  if (!course) return <Loading />;

  // Calculate dashboard statistics
  const totalCourses = course.length;

  const totalStudents = course.reduce(
    (total, item) => total + (item.enrolledStudents?.length || 0),
    0,
  );

  const totalEarnings = course.reduce((total, item) => {
    const studentsCount = item.enrolledStudents?.length || 0;
    const price = item.coursePrice - (item.discount * item.coursePrice) / 100;

    return total + studentsCount * price;
  }, 0);

  // Summary Cards
  const stats = [
    {
      label: "Total Courses",
      value: totalCourses,
      description: "Courses available in your account",
      icon: FaBookOpen,
      color: "text-indigo-600",
      bg: "bg-indigo-100",
    },
    {
      label: "Total Students",
      value: totalStudents,
      description: "Students enrolled in your courses",
      icon: FaUsers,
      color: "text-blue-600",
      bg: "bg-blue-100",
    },
    {
      label: "Total Earnings",
      value: `${currency} ${Math.floor(totalEarnings).toLocaleString()}`,
      description: "Estimated course revenue",
      icon: FaWallet,
      color: "text-violet-600",
      bg: "bg-violet-100",
    },
  ];

  return (
    <div className="relative isolate min-h-screen space-y-8 overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 px-4 py-8 pb-10 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-medium text-indigo-600">
            <FaGraduationCap />
            <span>Educator Workspace</span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            My Courses
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Manage your courses, track student enrolments and monitor earnings.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start rounded-xl border border-indigo-200 bg-white/80 px-4 py-3 shadow-sm backdrop-blur-sm sm:self-auto">
          <FaCircleCheck className="text-indigo-600" />
          <span className="text-sm font-semibold text-gray-700">
            {totalCourses} Courses
          </span>
        </div>
      </div>

      {/* Summary Cards */}
      <section>
        <div className="mb-5">
          <h2 className="text-lg font-bold text-gray-900">
            Performance Overview
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Track your courses, students and estimated revenue.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="group rounded-2xl border border-white/80 bg-white/90 p-5 shadow-lg shadow-indigo-100/60 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-xl hover:shadow-indigo-200/60"
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.bg} ${stat.color} transition-transform duration-300 group-hover:scale-110`}
                  >
                    <Icon className="text-xl" />
                  </div>

                  <FaArrowTrendUp className="text-lg text-indigo-500" />
                </div>

                <div className="mt-5">
                  <h2 className="text-2xl font-bold tracking-tight text-gray-900">
                    {stat.value}
                  </h2>

                  <p className="mt-1 text-sm font-semibold text-gray-700">
                    {stat.label}
                  </p>

                  <p className="mt-2 text-xs text-gray-500">
                    {stat.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Course Table */}
      <section className="overflow-hidden rounded-2xl border border-white/80 bg-white/95 shadow-xl shadow-indigo-100/70 backdrop-blur-sm">
        {/* Table Header */}
        <div className="flex flex-col justify-between gap-3 border-b border-indigo-100 bg-white/80 px-5 py-5 sm:flex-row sm:items-center sm:px-6">
          <div>
            <h2 className="text-lg font-bold text-gray-900">All Courses</h2>

            <p className="mt-1 text-sm text-gray-500">
              Overview of your published courses and performance.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1.5 sm:self-auto">
            <FaBookOpen className="text-xs text-indigo-600" />

            <span className="text-xs font-semibold text-indigo-700">
              {totalCourses} Total Courses
            </span>
          </div>
        </div>

        {/* Empty State */}
        {course.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100">
              <FaBookOpen className="text-3xl text-indigo-600" />
            </div>

            <h3 className="text-base font-bold text-gray-900">
              No Courses Available
            </h3>

            <p className="mt-2 max-w-sm text-sm text-gray-500">
              You haven't added any courses yet. Start creating your first
              course to share your knowledge.
            </p>
          </div>
        ) : (
          /* Courses Table */
          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left">
              <thead>
                <tr className="bg-slate-50/90 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <th className="px-6 py-4">#</th>
                  <th className="px-6 py-4">Course Information</th>
                  <th className="px-6 py-4">Earnings</th>
                  <th className="px-6 py-4">Students</th>
                  <th className="px-6 py-4">Published On</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {course.map((item, index) => {
                  const enrolledCount = item.enrolledStudents?.length || 0;

                  const discountedPrice =
                    item.coursePrice - (item.discount * item.coursePrice) / 100;

                  const earnings = Math.floor(enrolledCount * discountedPrice);

                  return (
                    <tr
                      key={item._id || index}
                      className="transition-colors duration-200 hover:bg-indigo-50/70"
                    >
                      {/* Number */}
                      <td className="px-6 py-4 text-sm font-medium text-gray-400">
                        {String(index + 1).padStart(2, "0")}
                      </td>

                      {/* Course Information */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={item.courseThumbnail}
                            alt={item.courseTitle}
                            className="h-12 w-20 shrink-0 rounded-lg border border-gray-200 object-cover"
                          />

                          <div className="max-w-[220px]">
                            <p className="truncate text-sm font-semibold text-gray-900">
                              {item.courseTitle}
                            </p>

                            <p className="mt-1 text-xs text-gray-500">
                              Course #{index + 1}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Earnings */}
                      <td className="px-6 py-4">
                        <p className="text-sm font-bold text-violet-600">
                          {currency} {earnings.toLocaleString()}
                        </p>
                      </td>

                      {/* Students */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
                          <FaUsers className="text-indigo-600" />
                          {enrolledCount}
                        </div>
                      </td>

                      {/* Published Date */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <FaRegCalendar className="text-gray-400" />

                          {item.createdAt
                            ? new Date(item.createdAt).toLocaleDateString()
                            : "N/A"}
                        </div>
                      </td>

                      {/* Status */}
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700">
                          <FaCircleCheck className="text-[10px]" />
                          Published
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Table Footer */}
        {course.length > 0 && (
          <div className="flex items-center justify-between border-t border-indigo-100 bg-slate-50/80 px-5 py-4 sm:px-6">
            <p className="text-xs text-gray-500">
              Showing{" "}
              <span className="font-semibold text-gray-700">
                {course.length}
              </span>{" "}
              courses
            </p>

            <span className="flex items-center gap-1 text-xs font-medium text-indigo-600">
              <FaGraduationCap />
              Hiru Learn
            </span>
          </div>
        )}
      </section>

      {/* Bottom Information */}
      <div className="flex flex-col gap-3 rounded-2xl border border-white/80 bg-gradient-to-r from-indigo-100 via-white to-blue-100 p-5 shadow-lg shadow-indigo-100/60 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
            <FaGraduationCap className="text-xl" />
          </div>

          <div>
            <h3 className="text-sm font-bold text-gray-900">
              Grow Your Teaching Career
            </h3>

            <p className="mt-1 text-xs text-gray-500">
              Create quality courses and inspire more learners with Hiru Learn.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-medium text-indigo-600">
          <FaArrowTrendUp />
          <span>Keep Growing</span>
        </div>
      </div>
    </div>
  );
};

export default MyCourses;
