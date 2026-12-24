import React, { useEffect, useState } from "react";
import { dummyStudentEnrolled } from "../../assets/assets";
import Loading from "../../components/student/Loading";

import {
  FaGraduationCap,
  FaUsers,
  FaBookOpen,
  FaRegCalendar,
  FaCircleCheck,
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
        className="h-10 w-10 shrink-0 rounded-full object-cover ring-2 ring-indigo-100"
      />
    );
  }

  return (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700 ring-2 ring-indigo-100">
      {initials}
    </div>
  );
};

const StudentEnrolled = () => {
  const [enrolledStudents, setEnrolledStudents] = useState(null);

  const fetchEnrolledStudents = async () => {
    setEnrolledStudents(dummyStudentEnrolled);
  };

  useEffect(() => {
    fetchEnrolledStudents();
  }, []);

  if (!enrolledStudents) return <Loading />;

  const totalEnrolled = enrolledStudents.length;

  const totalCourses = new Set(enrolledStudents.map((item) => item.courseTitle))
    .size;

  return (
    <div className="relative isolate min-h-screen space-y-8 overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 px-4 py-8 pb-10 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-indigo-600">
            <FaGraduationCap className="text-lg" />
            <span>Educator Workspace</span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Enrolled Students
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            View all students who have enrolled in your courses.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start rounded-xl border border-indigo-200 bg-white/80 px-4 py-3 shadow-sm backdrop-blur-sm sm:self-auto">
          <FaCircleCheck className="text-indigo-600" />
          <span className="text-sm font-semibold text-slate-700">
            {totalEnrolled} Enrolments
          </span>
        </div>
      </div>

      {/* Summary Cards */}
      <section>
        <div className="grid gap-5 sm:grid-cols-2">
          {/* Total Enrolments */}
          <div className="group rounded-2xl border border-white bg-white/90 p-5 shadow-lg shadow-indigo-100/50 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-100">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 transition-colors group-hover:bg-indigo-600 group-hover:text-white">
              <FaUsers className="text-xl" />
            </div>

            <div className="mt-5">
              <p className="text-2xl font-bold text-slate-900">
                {totalEnrolled}
              </p>

              <p className="mt-1 text-sm font-semibold text-slate-700">
                Total Enrolments
              </p>

              <p className="mt-2 text-xs text-slate-500">
                Students who joined your courses
              </p>
            </div>
          </div>

          {/* Active Courses */}
          <div className="group rounded-2xl border border-white bg-white/90 p-5 shadow-lg shadow-blue-100/50 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
              <FaBookOpen className="text-xl" />
            </div>

            <div className="mt-5">
              <p className="text-2xl font-bold text-slate-900">
                {totalCourses}
              </p>

              <p className="mt-1 text-sm font-semibold text-slate-700">
                Active Courses
              </p>

              <p className="mt-2 text-xs text-slate-500">
                Courses with enrolled students
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Enrolment Table */}
      <section className="overflow-hidden rounded-2xl border border-white bg-white/95 shadow-xl shadow-indigo-100/50 backdrop-blur-sm">
        {/* Table Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:px-6">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600">
                <FaUsers />
              </div>

              <h2 className="text-lg font-bold text-slate-900">All Students</h2>
            </div>

            <p className="mt-2 text-sm text-slate-500">
              A complete list of students enrolled in your courses.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1.5 sm:self-auto">
            <FaCircleCheck className="text-xs text-indigo-600" />

            <span className="text-xs font-semibold text-indigo-700">
              {totalEnrolled} Enrolments
            </span>
          </div>
        </div>

        {/* Empty State */}
        {totalEnrolled === 0 ? (
          <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100">
              <FaUsers className="text-3xl text-indigo-600" />
            </div>

            <h3 className="text-base font-bold text-slate-900">
              No Enrolments Yet
            </h3>

            <p className="mt-2 max-w-sm text-sm text-slate-500">
              Students will appear here once they enrol in your courses.
            </p>
          </div>
        ) : (
          /* Table */
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left">
              <thead>
                <tr className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <th className="px-6 py-4">#</th>
                  <th className="px-6 py-4">Student Name</th>
                  <th className="px-6 py-4">Course Title</th>
                  <th className="px-6 py-4">Enrolled On</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {enrolledStudents.map((item, index) => (
                  <tr
                    key={index}
                    className="transition-colors duration-200 hover:bg-indigo-50/70"
                  >
                    {/* Number */}
                    <td className="px-6 py-4 text-sm font-medium text-slate-400">
                      {String(index + 1).padStart(2, "0")}
                    </td>

                    {/* Student */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <StudentAvatar
                          src={item.student?.imageUrl}
                          name={item.student?.name}
                        />

                        <div>
                          <p className="text-sm font-semibold text-slate-900">
                            {item.student?.name || "Unknown Student"}
                          </p>

                          <p className="mt-0.5 text-xs text-slate-500">
                            Enrolled Student
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Course */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <FaBookOpen className="shrink-0 text-indigo-600" />

                        <span className="text-sm font-medium text-slate-700">
                          {item.courseTitle || "Course unavailable"}
                        </span>
                      </div>
                    </td>

                    {/* Date */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-sm text-slate-500">
                        <FaRegCalendar className="text-slate-400" />
                        {item.purchaseDate
                          ? new Date(item.purchaseDate).toLocaleDateString()
                          : "N/A"}
                      </div>
                    </td>

                    {/* Status */}
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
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
        {totalEnrolled > 0 && (
          <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/80 px-5 py-4 sm:px-6">
            <p className="text-xs text-slate-500">
              Showing{" "}
              <span className="font-semibold text-slate-700">
                {totalEnrolled}
              </span>{" "}
              students
            </p>

            <span className="flex items-center gap-1 text-xs font-semibold text-indigo-600">
              <FaGraduationCap />
              Hiru Learn
            </span>
          </div>
        )}
      </section>
    </div>
  );
};

export default StudentEnrolled;
