import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { assets } from "../../assets/assets";
import { AppContext } from "../../context/AppContext";

const MyEnrollments = () => {
  const { enrolledCourse, CalculateCourseDuration } = useContext(AppContext);

  const navigate = useNavigate();
  const courses = enrolledCourse || [];

  return (
    <div className="min-h-screen bg-gray-50 px-5 md:px-10 lg:px-16 py-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <span className="text-green-600 text-xs font-bold uppercase tracking-widest">
            Learning Dashboard
          </span>

          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mt-2">
            My Enrollments
          </h1>

          <p className="text-gray-500 text-sm mt-2">
            Track your courses and monitor your learning progress.
          </p>
        </div>

        {/* Enrollment Table */}
        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              {/* Table Header */}
              <thead className="bg-green-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-5 text-sm font-semibold text-gray-700 whitespace-nowrap">
                    Course
                  </th>

                  <th className="px-6 py-5 text-sm font-semibold text-gray-700 whitespace-nowrap">
                    Duration
                  </th>

                  <th className="px-6 py-5 text-sm font-semibold text-gray-700 whitespace-nowrap">
                    Completed
                  </th>

                  <th className="px-6 py-5 text-sm font-semibold text-gray-700 whitespace-nowrap">
                    Status
                  </th>
                </tr>
              </thead>

              {/* Table Body */}
              <tbody className="divide-y divide-gray-100">
                {courses.map((course, index) => (
                  <tr
                    key={course._id || index}
                    onClick={() => navigate(`/player/${course._id}`)}
                    className="hover:bg-green-50/50 transition-colors duration-200 cursor-pointer"
                  >
                    {/* Course Details */}
                    <td className="px-6 py-5 min-w-[280px]">
                      <div className="flex items-center gap-4">
                        <img
                          src={course.courseThumbnail}
                          alt={course.courseTitle}
                          className="w-20 h-14 rounded-lg object-cover border border-gray-100 shrink-0"
                        />

                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-gray-800 line-clamp-2">
                            {course.courseTitle}
                          </p>

                          <p className="text-xs text-gray-400 mt-1">
                            HiruLearn Course
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Duration */}
                    <td className="px-6 py-5 whitespace-nowrap">
                      <span className="text-sm font-medium text-gray-600">
                        {CalculateCourseDuration(course)}
                      </span>
                    </td>

                    {/* Progress */}
                    <td className="px-6 py-5 min-w-[180px]">
                      <div className="space-y-2">
                        <p className="text-sm font-semibold text-gray-700">
                          4 / 10
                          <span className="text-gray-400 font-normal ml-1">
                            Lectures
                          </span>
                        </p>

                        <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full w-[40%] bg-green-500 rounded-full" />
                        </div>
                      </div>
                    </td>

                    {/* Status */}
                    <td className="px-6 py-5 whitespace-nowrap">
                      <span className="inline-flex items-center gap-2 text-xs font-semibold text-green-700 bg-green-50 border border-green-100 px-4 py-2 rounded-full">
                        <span className="w-2 h-2 bg-green-500 rounded-full" />
                        On Going
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Empty State */}
            {courses.length === 0 && (
              <div className="flex flex-col items-center justify-center py-16 px-5 text-center">
                <div className="w-16 h-16 rounded-2xl bg-green-50 flex items-center justify-center mb-4">
                  <img
                    src={assets.lesson_icon}
                    alt="Lesson"
                    className="w-8 h-8 object-contain"
                  />
                </div>

                <h3 className="text-lg font-semibold text-gray-800">
                  No Enrolled Courses Yet
                </h3>

                <p className="text-sm text-gray-500 mt-2 max-w-sm">
                  You haven't enrolled in any courses yet. Start learning today
                  with HiruLearn!
                </p>

                <button
                  onClick={() => navigate("/course-list")}
                  className="mt-6 px-6 py-2.5 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold rounded-lg transition-colors"
                >
                  Explore Courses
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyEnrollments;
