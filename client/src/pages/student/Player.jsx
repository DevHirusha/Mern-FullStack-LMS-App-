import React, { useContext, useMemo, useCallback, useState } from "react";
import { AppContext } from "../../context/AppContext";
import { assets } from "../../assets/assets";
import { useParams, useNavigate } from "react-router-dom";
import humanizeDuration from "humanize-duration";
import YouTube from "react-youtube";
import axios from "axios";
import Loading from "../../components/student/Loading";
import {
  FaArrowLeft,
  FaPlay,
  FaChevronDown,
  FaChevronLeft,
  FaChevronRight,
  FaClock,
  FaBookOpen,
  FaCircleCheck,
  FaStar,
} from "react-icons/fa6";
import Footer from "../../components/student/Footer";
import Rating from "../../components/student/Rating";

const BRAND = "HiruLearn";

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const extractVideoId = (url) => {
  if (!url || typeof url !== "string") return null;
  const patterns = [
    /youtu\.be\/([^?&#/]+)/,
    /youtube\.com\/watch\?v=([^?&#/]+)/,
    /youtube\.com\/embed\/([^?&#/]+)/,
    /youtube\.com\/shorts\/([^?&#/]+)/,
  ];
  for (const re of patterns) {
    const m = url.match(re);
    if (m) return m[1];
  }
  return url.split("/").pop()?.split("?")[0] || null;
};

const formatDuration = (minutes) =>
  humanizeDuration((minutes || 0) * 60 * 1000, { units: ["h", "m"] });

/* ------------------------------------------------------------------ */
/* Lecture / Chapter subcomponents                                     */
/* ------------------------------------------------------------------ */

const LectureItem = ({ lecture, isActive, isViewed, onPlay }) => (
  <li>
    <button
      type="button"
      onClick={onPlay}
      className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors group ${
        isActive ? "bg-green-100/70" : "hover:bg-white"
      }`}
    >
      <div
        className={`w-8 h-8 shrink-0 rounded-lg flex items-center justify-center transition-colors ${
          isActive
            ? "bg-green-600 text-white shadow-sm shadow-green-600/30"
            : isViewed
              ? "bg-green-100 text-green-700"
              : "bg-white border border-gray-200 text-gray-400 group-hover:border-green-300 group-hover:text-green-600"
        }`}
      >
        {isViewed && !isActive ? (
          <FaCircleCheck size={12} aria-hidden="true" />
        ) : (
          <FaPlay size={10} aria-hidden="true" />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <p
          className={`text-sm font-medium truncate ${
            isActive ? "text-green-800" : "text-gray-700"
          }`}
        >
          {lecture.lectureTitle}
        </p>
        <div className="flex items-center gap-2 mt-0.5">
          <FaClock size={9} className="text-gray-400" aria-hidden="true" />
          <span className="text-xs text-gray-400 whitespace-nowrap">
            {formatDuration(lecture.lectureDuration)}
          </span>
          {lecture.isPreviewFree && (
            <span className="text-[10px] font-semibold text-green-700 bg-green-100 px-1.5 py-0.5 rounded-full">
              Free
            </span>
          )}
        </div>
      </div>
    </button>
  </li>
);

const ChapterAccordion = ({
  chapter,
  chapterIndex,
  isOpen,
  onToggle,
  viewedLectures,
  activeKey,
  onPlay,
}) => {
  const lectures = chapter.chapterContent || [];
  const completedInChapter = lectures.filter((_, li) =>
    viewedLectures.has(`${chapterIndex}-${li}`),
  ).length;
  const chapterProgress =
    lectures.length > 0
      ? Math.round((completedInChapter / lectures.length) * 100)
      : 0;

  return (
    <div className="border border-gray-100 rounded-xl overflow-hidden bg-white">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left hover:bg-green-50/50 transition-colors"
      >
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <div className="w-8 h-8 shrink-0 rounded-lg bg-green-100 text-green-700 flex items-center justify-center text-sm font-bold">
            {chapterIndex + 1}
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="text-sm font-semibold text-gray-900 line-clamp-1">
              {chapter.chapterTitle}
            </h3>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-xs text-gray-400">
                {completedInChapter}/{lectures.length} completed
              </span>
              {chapterProgress === 100 && lectures.length > 0 && (
                <FaCircleCheck
                  className="text-green-500"
                  size={11}
                  aria-hidden="true"
                />
              )}
            </div>
          </div>
        </div>
        <FaChevronDown
          size={12}
          aria-hidden="true"
          className={`text-gray-400 shrink-0 transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      <div
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <ul className="bg-gray-50 border-t border-gray-100">
            {lectures.map((lecture, lectureIndex) => {
              const uniqueKey = `${chapterIndex}-${lectureIndex}`;
              return (
                <LectureItem
                  key={lecture._id ?? lectureIndex}
                  lecture={lecture}
                  isActive={activeKey === uniqueKey}
                  isViewed={viewedLectures.has(uniqueKey)}
                  onPlay={() => onPlay(lecture, chapterIndex, lectureIndex)}
                />
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

const Player = () => {
  const { enrolledCourse, backendUrl } = useContext(AppContext);
  const { courseId } = useParams();
  const navigate = useNavigate();

  const [playData, setPlayData] = useState(null);
  const [openSection, setOpenSection] = useState({ 0: true });
  const [viewedLectures, setViewedLectures] = useState(() => new Set());
  const [hasRated, setHasRated] = useState(false);

  const isLoading = enrolledCourse == null;

  const courseData = useMemo(() => {
    if (!enrolledCourse) return null;
    return (
      enrolledCourse.find((c) => String(c._id) === String(courseId)) || null
    );
  }, [enrolledCourse, courseId]);

  const allLectures = useMemo(() => {
    if (!courseData?.courseContent) return [];
    const flat = [];
    courseData.courseContent.forEach((chapter, chapterIndex) => {
      (chapter.chapterContent || []).forEach((lecture, lectureIndex) => {
        flat.push({
          ...lecture,
          chapterIndex,
          lectureIndex,
          uniqueKey: `${chapterIndex}-${lectureIndex}`,
        });
      });
    });
    return flat;
  }, [courseData]);

  const totalLectures = allLectures.length;
  const completedCount = viewedLectures.size;
  const progressPercent =
    totalLectures > 0 ? Math.round((completedCount / totalLectures) * 100) : 0;

  const currentIndex = useMemo(() => {
    if (!playData) return -1;
    return allLectures.findIndex((l) => l.uniqueKey === playData.uniqueKey);
  }, [playData, allLectures]);

  const handleLecturePlay = useCallback(
    (lecture, chapterIndex, lectureIndex) => {
      const videoId = extractVideoId(lecture.lectureUrl);
      if (!videoId) return;
      const uniqueKey = `${chapterIndex}-${lectureIndex}`;
      setPlayData({
        videoId,
        lectureTitle: lecture.lectureTitle,
        uniqueKey,
      });
      setViewedLectures((prev) => new Set(prev).add(uniqueKey));
    },
    [],
  );

  const toggleSection = useCallback((index) => {
    setOpenSection((prev) => ({ ...prev, [index]: !prev[index] }));
  }, []);

  const handlePrev = useCallback(() => {
    if (currentIndex > 0) {
      const prev = allLectures[currentIndex - 1];
      handleLecturePlay(prev, prev.chapterIndex, prev.lectureIndex);
    }
  }, [currentIndex, allLectures, handleLecturePlay]);

  const handleNext = useCallback(() => {
    if (currentIndex < allLectures.length - 1) {
      const next = allLectures[currentIndex + 1];
      handleLecturePlay(next, next.chapterIndex, next.lectureIndex);
    }
  }, [currentIndex, allLectures, handleLecturePlay]);

  /* ---- Rating save ---- */
  const handleRate = useCallback(
    async (value) => {
      if (!courseData?._id) return;
      // TODO: adjust endpoint to match your backend route
      await axios.post(
        `${backendUrl}/api/courses/rate/${courseData._id}`,
        { rating: value },
        { withCredentials: true },
      );
      setHasRated(true);
    },
    [courseData, backendUrl],
  );

  /* ---- Loading / Not Found ---- */
  if (isLoading) return <Loading />;

  if (!courseData) {
    return (
      <main className="min-h-screen bg-[#f8faf9] flex items-center justify-center px-5">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-orange-50 flex items-center justify-center">
            <img
              src={assets.lesson_icon}
              alt=""
              className="w-8 h-8 object-contain"
            />
          </div>
          <h2 className="text-xl font-bold text-gray-900">Course Not Found</h2>
          <p className="text-sm text-gray-500 mt-2">
            You might not be enrolled in this course, or it may have been
            removed.
          </p>
          <button
            type="button"
            onClick={() => navigate("/my-enrollments")}
            className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-700 active:scale-[0.98] text-white text-sm font-semibold rounded-xl transition-all"
          >
            <FaArrowLeft size={12} aria-hidden="true" />
            Back to My Enrollments
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f8faf9]">
      {/* ---- Sticky top bar ---- */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-5 md:px-10 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => navigate(-1)}
              aria-label="Go back"
              className="w-10 h-10 shrink-0 rounded-xl bg-gray-50 hover:bg-green-50 text-gray-600 hover:text-green-600 flex items-center justify-center transition"
            >
              <FaArrowLeft size={14} aria-hidden="true" />
            </button>
            <div className="min-w-0">
              <p className="text-[11px] text-gray-400 font-semibold uppercase tracking-wider">
                Now Playing
              </p>
              <h1 className="text-sm md:text-base font-bold text-gray-900 truncate">
                {courseData.courseTitle}
              </h1>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-4 shrink-0">
            <div className="text-right">
              <p className="text-[11px] text-gray-400 font-semibold uppercase tracking-wider">
                Progress
              </p>
              <p className="text-sm font-bold text-green-600 tabular-nums">
                {progressPercent}%
              </p>
            </div>
            <div
              className="w-28 h-2 bg-gray-100 rounded-full overflow-hidden"
              role="progressbar"
              aria-valuenow={progressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full bg-green-500 rounded-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>
      </header>

      {/* ---- Content ---- */}
      <div className="max-w-7xl mx-auto px-5 md:px-10 py-8">
        {/* Grid: sidebar + video */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Sidebar */}
          <aside className="lg:col-span-1 lg:order-1 order-2">
            <div className="lg:sticky lg:top-24">
              <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
                <div className="p-5 border-b border-gray-100">
                  <div className="flex items-center gap-2 mb-1">
                    <FaBookOpen
                      className="text-green-600"
                      size={12}
                      aria-hidden="true"
                    />
                    <span className="text-[11px] font-bold text-green-600 uppercase tracking-widest">
                      Curriculum
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-gray-900">
                    Course Content
                  </h2>
                  <p className="text-xs text-gray-400 mt-1">
                    {courseData.courseContent?.length || 0} Chapters ·{" "}
                    {totalLectures} Lectures
                  </p>
                </div>

                <div className="max-h-[calc(100vh-280px)] overflow-y-auto p-4 space-y-2">
                  {courseData.courseContent?.map((chapter, chapterIndex) => (
                    <ChapterAccordion
                      key={chapter._id ?? chapterIndex}
                      chapter={chapter}
                      chapterIndex={chapterIndex}
                      isOpen={!!openSection[chapterIndex]}
                      onToggle={() => toggleSection(chapterIndex)}
                      viewedLectures={viewedLectures}
                      activeKey={playData?.uniqueKey}
                      onPlay={handleLecturePlay}
                    />
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Video panel */}
          <section className="lg:col-span-2 lg:order-2 order-1">
            <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
              {/* Player */}
              <div className="relative bg-gray-900 aspect-video">
                {playData ? (
                  <YouTube
                    videoId={playData.videoId}
                    opts={{
                      width: "100%",
                      height: "100%",
                      playerVars: {
                        autoplay: 1,
                        rel: 0,
                        modestbranding: 1,
                      },
                    }}
                    className="w-full h-full"
                    iframeClassName="w-full h-full"
                  />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-5 text-center">
                    <div className="w-16 h-16 rounded-full bg-green-600 flex items-center justify-center mb-5 shadow-lg shadow-green-600/40">
                      <FaPlay
                        className="text-white ml-1"
                        size={20}
                        aria-hidden="true"
                      />
                    </div>
                    <h2 className="text-xl font-bold">
                      Welcome to {courseData.courseTitle}
                    </h2>
                    <p className="text-gray-300 text-sm mt-2 max-w-md leading-relaxed">
                      Select a lecture from the curriculum to begin your
                      learning journey.
                    </p>
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="p-5 md:p-7 border-b border-gray-100">
                <span className="text-[11px] font-bold text-green-600 uppercase tracking-widest">
                  {playData ? "Now Playing" : "Getting Started"}
                </span>
                <h2 className="text-lg md:text-xl font-bold text-gray-900 mt-1.5 line-clamp-2">
                  {playData?.lectureTitle || courseData.courseTitle}
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  Enjoy learning with {BRAND}.
                </p>
              </div>

              {/* Prev / Next */}
              {playData && allLectures.length > 0 && (
                <div className="p-5 md:p-7 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={handlePrev}
                    disabled={currentIndex <= 0}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border border-gray-200 text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  >
                    <FaChevronLeft size={11} aria-hidden="true" />
                    Previous
                  </button>

                  <span className="text-xs text-gray-400 whitespace-nowrap tabular-nums">
                    {currentIndex + 1} / {allLectures.length}
                  </span>

                  <button
                    type="button"
                    onClick={handleNext}
                    disabled={currentIndex >= allLectures.length - 1}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-green-600 hover:bg-green-700 active:scale-[0.98] text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  >
                    Next
                    <FaChevronRight size={11} aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* ---- Rate This Course (full-width, outside grid) ---- */}
        <section
          aria-labelledby="rate-heading"
          className="mt-8 bg-white border border-gray-100 rounded-2xl shadow-sm p-6 md:p-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <FaStar
                  className="text-yellow-400"
                  size={14}
                  aria-hidden="true"
                />
                <span className="text-[11px] font-bold text-green-600 uppercase tracking-widest">
                  Feedback
                </span>
              </div>
              <h2
                id="rate-heading"
                className="text-lg md:text-xl font-bold text-gray-900"
              >
                Rate This Course
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                {hasRated
                  ? "Thanks for your feedback — it helps us improve."
                  : "How was your experience with this course?"}
              </p>
            </div>

            <Rating
              initialRating={courseData.userRating || 0}
              onRate={handleRate}
              size={28}
              showValue
              label="Rate this course"
            />
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
};

export default Player;
