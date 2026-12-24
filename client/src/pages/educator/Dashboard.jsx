import Loading from "../../components/student/Loading";
import { dummyDashboardData } from "../../assets/assets";
import { AppContext } from "../../context/AppContext";
import React, { useContext, useEffect, useState } from "react";

import {
  FaArrowTrendUp,
  FaArrowUpRightFromSquare,
  FaBookOpen,
  FaGraduationCap,
  FaUsers,
  FaWallet,
  FaChartLine,
  FaCircleCheck,
  FaRegClock,
} from "react-icons/fa6";

// Student Avatar Component
const StudentAvatar = ({ src, name }) => {
  const [failed, setFailed] = useState(false);

  const initials = (name || "Student")
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  if (src && !failed) {
    return (
      <img
        src={src}
        alt={name || "Student"}
        onError={() => setFailed(true)}
        className="h-10 w-10 shrink-0 rounded-full object-cover ring-2 ring-gray-200"
      />
    );
  }

  return (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700 ring-2 ring-gray-200">
      {initials}
    </div>
  );
};

// Educator Dashboard
const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const { currency } = useContext(AppContext);

  const fetchDashBoardData = async () => {
    setDashboardData(dummyDashboardData);
  };

  useEffect(() => {
    fetchDashBoardData();
  }, []);

  if (!dashboardData) return <Loading />;

  const students = dashboardData.enrolledStudentsData || [];

  // Dashboard Statistics
  const stats = [
    {
      label: "Total Enrolments",
      value: students.length,
      description: "Students enrolled in your courses",
      icon: FaUsers,
      trend: "+12%",
      color: "text-indigo-600",
      bg: "bg-indigo-100",
    },
    {
      label: "Total Courses",
      value: dashboardData.totalCourses,
      description: "Courses published on Hiru Learn",
      icon: FaBookOpen,
      trend: "+4%",
      color: "text-blue-600",
      bg: "bg-blue-100",
    },
    {
      label: "Total Earnings",
      value: `${currency} ${dashboardData.totalEarnings.toLocaleString()}`,
      description: "Your total course revenue",
      icon: FaWallet,
      trend: "+18%",
      color: "text-violet-600",
      bg: "bg-violet-100",
    },
  ];

  return (
    <div className="relative isolate min-h-screen space-y-8 overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 px-4 py-8 pb-10 sm:px-6 lg:px-8">
      {/* Dashboard Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-medium text-indigo-600">
            <FaGraduationCap />
            <span>Educator Workspace</span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            Dashboard Overview
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Welcome back! Here's what's happening with your courses.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start rounded-xl border border-indigo-200 bg-white/80 px-4 py-3 shadow-sm backdrop-blur-sm sm:self-auto">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-indigo-500"></span>
          </span>

          <span className="text-sm font-semibold text-gray-700">
            Dashboard Active
          </span>
        </div>
      </div>

      {/* Statistics Section */}
      <section>
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-gray-900">
              Performance Overview
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Track your teaching performance at a glance.
            </p>
          </div>

          <FaChartLine className="hidden text-xl text-indigo-600 sm:block" />
        </div>

        {/* Statistics Cards */}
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

                  <div className="flex items-center gap-1 rounded-full bg-indigo-100 px-2.5 py-1 text-xs font-bold text-indigo-700">
                    <FaArrowTrendUp />
                    {stat.trend}
                  </div>
                </div>

                <div className="mt-5">
                  <p className="text-2xl font-bold tracking-tight text-gray-900">
                    {stat.value}
                  </p>

                  <p className="mt-1 text-sm font-semibold text-gray-700">
                    {stat.label}
                  </p>

                  <p className="mt-2 text-xs text-gray-500">
                    {stat.description}
                  </p>
                </div>

                <div className="mt-5 h-1 w-full overflow-hidden rounded-full bg-gray-200">
                  <div
                    className={`h-full rounded-full ${
                      stat.label === "Total Enrolments"
                        ? "w-3/4 bg-indigo-500"
                        : stat.label === "Total Courses"
                          ? "w-1/2 bg-blue-500"
                          : "w-4/5 bg-violet-500"
                    }`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Recent Enrolments Section */}
      <section className="overflow-hidden rounded-2xl border border-white/80 bg-white/95 shadow-xl shadow-indigo-100/70 backdrop-blur-sm">
        {/* Table Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-indigo-100 bg-white/80 px-5 py-5 sm:flex-row sm:items-center sm:px-6">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600">
                <FaUsers />
              </div>

              <h2 className="text-lg font-bold text-gray-900">
                Recent Enrolments
              </h2>
            </div>

            <p className="mt-2 text-sm text-gray-500">
              Monitor the latest students joining your courses.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1.5 sm:self-auto">
            <FaCircleCheck className="text-xs text-indigo-600" />

            <span className="text-xs font-semibold text-indigo-700">
              {students.length} Enrolments
            </span>
          </div>
        </div>

        {/* Empty State */}
        {students.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100">
              <FaGraduationCap className="text-3xl text-indigo-600" />
            </div>

            <h3 className="text-base font-bold text-gray-900">
              No Enrolments Yet
            </h3>

            <p className="mt-2 max-w-sm text-sm text-gray-500">
              Your enrolled students will appear here once they join your
              courses.
            </p>
          </div>
        ) : (
          /* Enrolment Table */
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left">
              <thead>
                <tr className="bg-slate-50/90 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <th className="px-6 py-4">#</th>
                  <th className="px-6 py-4">Student Information</th>
                  <th className="px-6 py-4">Course Details</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {students.map((student, index) => (
                  <tr
                    key={student._id || index}
                    className="transition-colors duration-200 hover:bg-indigo-50/80"
                  >
                    <td className="px-6 py-4 text-sm font-medium text-gray-400">
                      {String(index + 1).padStart(2, "0")}
                    </td>

                    {/* Student Information */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <StudentAvatar
                          src={student.imageUrl}
                          name={student.name}
                        />

                        <div>
                          <p className="text-sm font-semibold text-gray-900">
                            {student.name || "Unknown Student"}
                          </p>

                          <p className="mt-0.5 text-xs text-gray-500">
                            Enrolled Student
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Course Details */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <FaBookOpen className="shrink-0 text-indigo-600" />

                        <span className="text-sm font-medium text-gray-700">
                          {student.courseTitle || "Course unavailable"}
                        </span>
                      </div>
                    </td>

                    {/* Status */}
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700">
                        <FaCircleCheck className="text-[10px]" />
                        Active
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Table Footer */}
        {students.length > 0 && (
          <div className="flex items-center justify-between border-t border-indigo-100 bg-slate-50/80 px-5 py-4 sm:px-6">
            <p className="text-xs text-gray-500">
              Showing{" "}
              <span className="font-semibold text-gray-700">
                {students.length}
              </span>{" "}
              students
            </p>

            <span className="flex items-center gap-1 text-xs font-medium text-indigo-600">
              <FaArrowUpRightFromSquare />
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
              Keep Growing with Hiru Learn
            </h3>

            <p className="mt-1 text-xs text-gray-500">
              Create engaging courses and inspire more learners.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-medium text-indigo-600">
          <FaRegClock />
          <span>Your educator workspace</span>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
