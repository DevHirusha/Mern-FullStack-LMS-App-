import React, { useContext, useMemo, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { assets } from "../../assets/assets";
import { AppContext } from "../../context/AppContext";
import {
  FaBookOpen,
  FaClock,
  FaPlay,
  FaArrowRight,
  FaGraduationCap,
  FaCircleCheck,
} from "react-icons/fa6";

const BRAND_NAME = "HiruLearn";

const StatCard = ({ icon: Icon, label, value, color }) => (
  <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
    <div
      className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${color.bg} ${color.text}`}
    >
      <Icon size={19} aria-hidden="true" />
    </div>
    <p className="text-sm text-gray-500">{label}</p>
    <h2 className="text-3xl font-bold text-gray-900 mt-1 tabular-nums">
      {value}
    </h2>
  </div>
);

const ProgressBar = ({ value }) => (
  <div
    className="w-full h-2 bg-gray-100 rounded-full overflow-hidden"
    role="progressbar"
    aria-valuenow={value}
    aria-valuemin={0}
    aria-valuemax={100}
  >
    <div
      className="h-full bg-green-500 rounded-full transition-all duration-500"
      style={{ width: `${value}%` }}
    />
  </div>
);

const CourseCard = ({
  course,
  duration,
  totalLectures,
  completedLectures,
  onContinue,
}) => {
  const progress =
    totalLectures > 0
      ? Math.min(100, Math.round((completedLectures / totalLectures) * 100))
      : 0;
  const completed = Math.min(completedLectures, totalLectures);

  return (
    <article className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
      {/* Thumbnail */}
      <div className="relative overflow-hidden">
        <img
          src={course.courseThumbnail}
          alt={course.courseTitle}
          loading="lazy"
          className="w-full h-48 object-cover hover:scale-105 transition-transform duration-500"
        />
        <span className="absolute top-4 left-4 bg-white/95 text-green-700 text-xs font-bold px-3 py-2 rounded-full shadow-sm">
          Enrolled
        </span>
      </div>

      {/* Body */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="text-base font-bold text-gray-900 line-clamp-2">
          {course.courseTitle}
        </h3>
        <p className="text-xs text-gray-400 mt-2">
          {BRAND_NAME} Professional Course
        </p>

        {/* Meta */}
        <div className="flex items-center gap-5 mt-5 text-gray-500 text-xs">
          <span className="flex items-center gap-2">
            <FaClock className="text-green-600" aria-hidden="true" />
            {duration}
          </span>
          <span className="flex items-center gap-2">
            <FaBookOpen className="text-green-600" aria-hidden="true" />
            {totalLectures} Lectures
          </span>
        </div>

        {/* Progress */}
        <div className="mt-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-gray-600">
              Learning Progress
            </span>
            <span className="text-xs font-bold text-green-600 tabular-nums">
              {progress}%
            </span>
          </div>
          <ProgressBar value={progress} />
          <p className="text-xs text-gray-400 mt-2">
            {completed} of {totalLectures} lectures completed
          </p>
        </div>

        {/* CTA — pinned to bottom by flex-1 on the body */}
        <button
          type="button"
          onClick={onContinue}
          className="w-full mt-6 flex items-center justify-center gap-3 bg-green-600 hover:bg-green-700 active:scale-[0.98] text-white py-3 rounded-xl text-sm font-semibold transition-all duration-300"
        >
          <FaPlay size={11} aria-hidden="true" />
          Continue Learning
          <FaArrowRight size={12} aria-hidden="true" />
        </button>
      </div>
    </article>
  );
};

const EmptyState = ({ onExplore }) => (
  <div className="bg-white border border-gray-100 rounded-3xl py-20 px-5 text-center shadow-sm">
    <div className="w-20 h-20 bg-green-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
      <img
        src={assets.lesson_icon}
        alt=""
        className="w-10 h-10 object-contain"
      />
    </div>
    <h3 className="text-xl font-bold text-gray-900">
      Start Your Learning Journey!
    </h3>
    <p className="text-sm text-gray-500 mt-3 max-w-md mx-auto leading-7">
      You haven&apos;t enrolled in any courses yet. Explore our courses and take
      the next step towards achieving your goals.
    </p>
    <button
      type="button"
      onClick={onExplore}
      className="mt-7 inline-flex items-center gap-3 px-7 py-3 bg-green-600 hover:bg-green-700 active:scale-[0.98] text-white text-sm font-semibold rounded-xl transition-all"
    >
      Explore Courses
      <FaArrowRight size={13} aria-hidden="true" />
    </button>
  </div>
);

const MyEnrollments = () => {
  const { enrolledCourse, CalculateCourseDuration, CalculateNoOfLectures } =
    useContext(AppContext);

  const navigate = useNavigate();
  const courses = useMemo(() => enrolledCourse ?? [], [enrolledCourse]);

  const stats = useMemo(() => {
    return courses.reduce(
      (acc, course) => {
        acc.enrolled += 1;
        acc.totalLectures += CalculateNoOfLectures(course) || 0;
        // TODO: swap to real per-course progress when backend exposes it
        acc.completedLectures += course.completedLectures ?? 0;
        return acc;
      },
      { enrolled: 0, totalLectures: 0, completedLectures: 0 },
    );
  }, [courses, CalculateNoOfLectures]);

  const goToCourseList = useCallback(
    () => navigate("/course-list"),
    [navigate],
  );

  const goToPlayer = useCallback((id) => navigate(`/player/${id}`), [navigate]);

  return (
    <main className="min-h-screen bg-[#f8faf9] px-5 md:px-10 lg:px-16 py-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-10">
          <div>
            <span className="text-green-600 text-xs font-bold uppercase tracking-[3px]">
              My Learning Space
            </span>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
              My Enrollments
            </h1>
            <p className="text-gray-500 mt-2 text-sm md:text-base">
              Continue your learning journey and achieve your goals.
            </p>
          </div>

          <button
            type="button"
            onClick={goToCourseList}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-700 active:scale-[0.98] text-white text-sm font-semibold rounded-xl transition-all shadow-lg shadow-green-600/20"
          >
            Explore Courses
            <FaArrowRight size={13} aria-hidden="true" />
          </button>
        </header>

        {/* Stats */}
        <section
          aria-label="Learning statistics"
          className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10"
        >
          <StatCard
            icon={FaGraduationCap}
            label="Enrolled Courses"
            value={stats.enrolled}
            color={{ bg: "bg-green-50", text: "text-green-600" }}
          />
          <StatCard
            icon={FaBookOpen}
            label="Available Lectures"
            value={stats.totalLectures}
            color={{ bg: "bg-blue-50", text: "text-blue-600" }}
          />
          <StatCard
            icon={FaCircleCheck}
            label="Lectures Completed"
            value={stats.completedLectures}
            color={{ bg: "bg-orange-50", text: "text-orange-500" }}
          />
        </section>

        {/* Courses */}
        <section aria-labelledby="courses-heading">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2
                id="courses-heading"
                className="text-xl font-bold text-gray-900"
              >
                Your Learning Courses
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Pick up where you left off.
              </p>
            </div>
            <span className="text-sm font-medium text-green-700 bg-green-50 px-4 py-2 rounded-full whitespace-nowrap">
              {courses.length} {courses.length === 1 ? "Course" : "Courses"}
            </span>
          </div>

          {courses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {courses.map((course, index) => {
                const totalLectures = CalculateNoOfLectures(course) || 0;
                const completedLectures = course.completedLectures ?? 0;

                return (
                  <CourseCard
                    key={course._id ?? index}
                    course={course}
                    duration={CalculateCourseDuration(course)}
                    totalLectures={totalLectures}
                    completedLectures={completedLectures}
                    onContinue={() => goToPlayer(course._id)}
                  />
                );
              })}
            </div>
          ) : (
            <EmptyState onExplore={goToCourseList} />
          )}
        </section>
      </div>
    </main>
  );
};

export default MyEnrollments;
