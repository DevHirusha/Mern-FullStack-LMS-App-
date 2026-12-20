import Loading from "../../components/student/Loading";
import { AppContext } from "../../context/AppContext";
import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { assets } from "../../assets/assets";
import { FaCheck } from "react-icons/fa6";
import humanizeDuration from "humanize-duration";
import Footer from "../../components/student/Footer";
import YouTube from "react-youtube";

const CourseDetails = () => {
  const { id } = useParams();
  const [courseData, setCourseData] = useState(null);
  const [openSection, setOpenSection] = useState({});
  const [isAlreadyEnrolled, setIsAlreadyEnrolled] = useState(true);
  const [playData, setPlayData] = useState(null);

  const {
    allCourse,
    enrolledCourse,
    calculateRating,
    CalculateChapterTime,
    CalculateCourseDuration,
    CalculateNoOfLectures,
    currency,
  } = useContext(AppContext);

  const fetchCourseData = async () => {
    const findCourse = allCourse.find((course) => course._id === id);
    setCourseData(findCourse);
  };

  useEffect(() => {
    fetchCourseData();
  }, [allCourse, id]);

  useEffect(() => {
    if (courseData && enrolledCourse) {
      const isEnrolled = enrolledCourse.some(
        (course) => course._id === courseData._id,
      );

      setIsAlreadyEnrolled(isEnrolled);
    }
  }, [courseData, enrolledCourse]);

  const toogleSection = (index) => {
    setOpenSection((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return courseData ? (
    <>
      <div className="relative isolate overflow-hidden bg-gradient-to-b from-green-50 via-white to-white">
        {/* Background */}
        <div className="absolute top-0 left-0 w-full h-[450px] bg-gradient-to-br from-green-100/70 via-green-50/40 to-transparent pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-5 md:px-10 lg:px-16 py-12 md:py-20">
          {/* Main Layout */}
          <div className="flex flex-col-reverse lg:flex-row gap-10 xl:gap-16 items-start">
            {/* LEFT SECTION */}
            <div className="flex-1 w-full min-w-0">
              {/* Course Title */}
              <div>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-100 text-green-700 text-xs font-semibold mb-5">
                  <span className="w-2 h-2 bg-green-600 rounded-full" />
                  Professional Online Course
                </span>

                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight tracking-tight">
                  {courseData.courseTitle}
                </h1>

                <p
                  className="mt-5 text-gray-600 text-sm md:text-base leading-8 max-w-3xl"
                  dangerouslySetInnerHTML={{
                    __html: courseData.courseDescription.slice(0, 200),
                  }}
                />
              </div>

              {/* Ratings */}
              <div className="flex flex-wrap items-center gap-3 mt-6 text-sm">
                <span className="font-bold text-gray-900">
                  {calculateRating(courseData)}
                </span>

                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <img
                      key={i}
                      src={
                        i < Math.floor(calculateRating(courseData))
                          ? assets.star
                          : assets.star_blank
                      }
                      alt=""
                      className="w-4 h-4"
                    />
                  ))}
                </div>

                <span className="text-green-700 font-medium">
                  ({courseData.courseRatings.length} ratings)
                </span>

                <span className="text-gray-400">|</span>

                <span className="text-gray-500">
                  {courseData.courseRatings.length} students
                </span>
              </div>

              {/* Instructor */}
              <p className="text-sm text-gray-500 mt-5">
                Course created by{" "}
                <span className="text-green-700 font-semibold underline underline-offset-4">
                  HiruLearn
                </span>
              </p>

              {/* COURSE STRUCTURE */}
              <div className="mt-12">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                  <div>
                    <span className="text-green-600 text-xs font-bold uppercase tracking-widest">
                      Curriculum
                    </span>
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-1">
                      Course Structure
                    </h2>
                  </div>

                  <span className="text-sm text-gray-500">
                    {courseData.courseContent.length} Chapters
                  </span>
                </div>

                <div className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-sm">
                  {courseData.courseContent.map((chapter, index) => (
                    <div
                      key={index}
                      className="border-b border-gray-100 last:border-b-0"
                    >
                      {/* Chapter Header */}
                      <button
                        type="button"
                        onClick={() => toogleSection(index)}
                        className="w-full flex items-center justify-between gap-4 px-5 py-5 text-left bg-white hover:bg-green-50/70 transition-all duration-300"
                      >
                        <div className="flex items-center gap-4 min-w-0">
                          <div className="w-9 h-9 shrink-0 rounded-xl bg-green-100 text-green-700 flex items-center justify-center font-bold text-sm">
                            {index + 1}
                          </div>

                          <div className="min-w-0">
                            <h3 className="font-semibold text-gray-800 text-sm md:text-base">
                              {chapter.chapterTitle}
                            </h3>

                            <p className="text-xs text-gray-400 mt-1">
                              {chapter.chapterContent.length} Lectures
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 shrink-0">
                          <span className="hidden sm:block text-xs text-gray-500">
                            {CalculateChapterTime(chapter)}
                          </span>

                          <img
                            src={assets.down_arrow_icon}
                            alt="Expand"
                            className={`w-3.5 h-3.5 transition-transform duration-300 ${
                              openSection[index] ? "rotate-180" : ""
                            }`}
                          />
                        </div>
                      </button>

                      {/* Lecture List */}
                      <div
                        className={`grid transition-all duration-300 ease-in-out ${
                          openSection[index]
                            ? "grid-rows-[1fr]"
                            : "grid-rows-[0fr]"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <ul className="bg-gray-50/70 px-4 sm:px-6 py-2">
                            {chapter.chapterContent.map((lecture, i) => (
                              <li
                                key={i}
                                className="flex items-center justify-between gap-4 py-4 border-b border-gray-100 last:border-b-0"
                              >
                                <div className="flex items-center gap-3 min-w-0">
                                  <div className="w-8 h-8 shrink-0 rounded-lg bg-white border border-gray-100 flex items-center justify-center">
                                    <img
                                      src={assets.play_icon}
                                      alt="Play"
                                      className="w-3.5 h-3.5"
                                    />
                                  </div>

                                  <p className="text-sm text-gray-700 font-medium truncate">
                                    {lecture.lectureTitle}
                                  </p>
                                </div>

                                <div className="flex items-center gap-3 shrink-0">
                                  {lecture.isPreviewFree && (
                                    <span
                                      className="text-[10px] sm:text-xs font-semibold text-green-700 bg-green-100 px-3 py-1.5 rounded-full cursor-pointer hover:bg-green-200 transition-colors"
                                      onClick={() =>
                                        setPlayData({
                                          videoId: lecture.lectureUrl
                                            .split("/")
                                            .pop(),
                                        })
                                      }
                                    >
                                      Free Preview
                                    </span>
                                  )}

                                  <span className="text-xs text-gray-400 whitespace-nowrap">
                                    {humanizeDuration(
                                      lecture.lectureDuration * 60 * 1000,
                                      { units: ["h", "m"] },
                                    )}
                                  </span>
                                </div>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* COURSE DESCRIPTION */}
              <div className="mt-10 bg-white rounded-2xl border border-gray-200 p-6 md:p-8 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-1.5 h-8 bg-green-600 rounded-full" />

                  <div>
                    <span className="text-xs text-green-600 font-bold uppercase tracking-widest">
                      Overview
                    </span>

                    <h2 className="text-xl md:text-2xl font-bold text-gray-900">
                      Course Description
                    </h2>
                  </div>
                </div>

                <div
                  className="text-gray-600 text-sm md:text-base leading-8 text-justify rich-text"
                  dangerouslySetInnerHTML={{
                    __html: courseData.courseDescription,
                  }}
                />
              </div>
            </div>

            {/* RIGHT SECTION - COURSE CARD */}
            <div className="w-full lg:w-[370px] xl:w-[390px] shrink-0 lg:sticky lg:top-24">
              <div className="bg-white rounded-2xl border border-gray-200 shadow-xl shadow-gray-200/50 overflow-hidden">
                {/* Course Thumbnail */}
                <div className="relative overflow-hidden">
                  {playData ? (
                    <YouTube
                      videoId={playData.videoId}
                      opts={{ playerVars: { autoplay: 1 } }}
                      iframeClassName="w-full aspect-video"
                    />
                  ) : (
                    <img
                      src={courseData.courseThumbnail}
                      alt={courseData.courseTitle}
                      className="w-full aspect-video object-cover"
                    />
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

                  <span className="absolute bottom-4 left-4 text-white text-xs font-semibold bg-black/40 backdrop-blur-md px-4 py-2 rounded-full">
                    HiruLearn Course
                  </span>
                </div>

                {/* Pricing */}
                <div className="p-6">
                  <div className="flex items-center gap-2 text-sm text-red-500 font-medium mb-5">
                    <img
                      src={assets.time_left_clock_icon}
                      alt="Time left"
                      className="w-4 h-4"
                    />
                    <p>
                      <span className="font-bold">5 days</span> left at this
                      price!
                    </p>
                  </div>

                  <div className="flex items-end flex-wrap gap-3">
                    <h2 className="text-3xl font-bold text-gray-900">
                      {currency}{" "}
                      {(
                        courseData.coursePrice -
                        (courseData.discount * courseData.coursePrice) / 100
                      ).toFixed(2)}
                    </h2>

                    <span className="text-gray-400 line-through text-sm mb-1">
                      {currency} {courseData.coursePrice}
                    </span>
                  </div>

                  <p className="text-green-700 font-semibold text-sm mt-2">
                    Save {courseData.discount}% on this course
                  </p>

                  <div className="border-t border-gray-100 my-6" />

                  {/* Course Information */}
                  <div className="space-y-5">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-yellow-50 rounded-lg flex items-center justify-center">
                          <img
                            src={assets.star}
                            alt="Rating"
                            className="w-4 h-4"
                          />
                        </div>

                        <span className="text-sm text-gray-600">
                          Course Rating
                        </span>
                      </div>

                      <span className="text-sm font-semibold text-gray-900">
                        {calculateRating(courseData)} / 5
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-blue-50 rounded-lg flex items-center justify-center">
                          <img
                            src={assets.time_clock_icon}
                            alt="Duration"
                            className="w-4 h-4"
                          />
                        </div>

                        <span className="text-sm text-gray-600">
                          Course Duration
                        </span>
                      </div>

                      <span className="text-sm font-semibold text-gray-900">
                        {CalculateCourseDuration(courseData)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-purple-50 rounded-lg flex items-center justify-center">
                          <img
                            src={assets.lesson_icon}
                            alt="Lessons"
                            className="w-4 h-4"
                          />
                        </div>

                        <span className="text-sm text-gray-600">
                          Total Lessons
                        </span>
                      </div>

                      <span className="text-sm font-semibold text-gray-900">
                        {CalculateNoOfLectures(courseData)}
                      </span>
                    </div>
                  </div>

                  {/* Enroll Button */}
                  <button
                    type="button"
                    className="w-full mt-7 py-4 rounded-xl bg-green-600 hover:bg-green-700 text-white font-semibold text-sm shadow-lg shadow-green-600/20 hover:shadow-green-600/30 transition-all duration-300 active:scale-[0.98]"
                  >
                    {isAlreadyEnrolled ? "Already Enrolled" : "Enroll Now"}
                  </button>

                  <p className="text-center text-xs text-gray-400 mt-3">
                    Learn anytime, anywhere with HiruLearn.
                  </p>
                </div>
              </div>

              {/* What's Included */}
              <div className="mt-6 bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-5">
                  What's in the course?
                </h3>

                <ul className="space-y-4">
                  {[
                    "Full Lifetime Access",
                    "Beginner to Advanced Lessons",
                    "Practical Hands-on Projects",
                    "Quizzes and Assignments",
                    "Expert Instructor Support",
                    "Learn at Your Own Pace",
                  ].map((item, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-sm text-gray-600"
                    >
                      <span className="w-5 h-5 shrink-0 rounded-full bg-green-100 text-green-700 flex items-center justify-center text-xs font-bold">
                        <FaCheck className="text-xs" />
                      </span>

                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  ) : (
    <Loading />
  );
};

export default CourseDetails;
