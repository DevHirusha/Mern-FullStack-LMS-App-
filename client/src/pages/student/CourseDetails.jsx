import Loading from "../../components/student/Loading";
import { AppContext } from "../../context/AppContext";
import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { assets } from "../../assets/assets";
import humanizeDuration from "humanize-duration";

const CourseDetails = () => {
  const { id } = useParams();
  const [courseData, setCourseData] = useState(null);
  const [openSection, setOpenSection] = useState({});

  const {
    allCourse,
    calculateRating,
    CalculateChapterTime,
    CalculateCourseDuration,
    CalculateNoOfLectures,
  } = useContext(AppContext);

  const fetchCourseData = async () => {
    const findCourse = allCourse.find((course) => course._id === id);
    setCourseData(findCourse);
  };

  useEffect(() => {
    fetchCourseData();
  }, []);

  const toogleSection = (index) => {
    setOpenSection((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  return courseData ? (
    <>
      <div className="relative isolate flex md:flex-row flex-col-reverse gap-10 items-start justify-between md:px-36 px-8 md:pt-30 pt-20 pb-20 text-left">
        {/* Background Gradient */}
        <div className="absolute inset-x-0 top-0 h-section-height z-0 pointer-events-none bg-gradient-to-b from-green-200 via-green-100 to-white"></div>

        {/* Left Column */}
        <div className="relative z-10 flex-1 max-w-3xl">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
            {courseData.courseTitle}
          </h1>

          <p
            className="mt-5 text-gray-600 text-sm md:text-base leading-7"
            dangerouslySetInnerHTML={{
              __html: courseData.courseDescription.slice(0, 200),
            }}
          ></p>

          {/* Review and Ratings */}
          <div className="flex flex-wrap items-center gap-2 mt-5 text-sm">
            <p className="font-semibold text-gray-800">
              {calculateRating(courseData)}
            </p>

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
                  className="w-3.5 h-3.5"
                />
              ))}
            </div>

            <p className="text-green-600 font-medium">
              ({courseData.courseRatings.length}{" "}
              {courseData.courseRatings.length > 1 ? "ratings" : "rating"})
            </p>

            <p className="text-gray-500">
              {courseData.courseRatings.length}{" "}
              {courseData.courseRatings.length > 1 ? "students" : "student"}
            </p>
          </div>

          <p className="text-sm text-gray-600 mt-4">
            Course by{" "}
            <span className="text-green-600 underline font-semibold">
              HiruLearn
            </span>
          </p>

          {/* Course Structure */}
          <div className="mt-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-5">
              Course Structure
            </h2>

            <div className="border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm">
              {courseData.courseContent.map((chapter, index) => (
                <div
                  key={index}
                  className="border-b border-gray-200 last:border-b-0"
                >
                  {/* Chapter Header */}
                  <div className="flex items-center justify-between gap-4 px-5 py-4 bg-gradient-to-r from-green-50 to-white hover:from-green-100 hover:to-green-50 transition-all duration-300 cursor-pointer">
                    <div
                      className="flex items-center gap-3 min-w-0 cursor-pointer"
                      onClick={() => toogleSection(index)}
                    >
                      <img
                        src={assets.down_arrow_icon}
                        alt="arrow_icon"
                        className={`w-3.5 h-3.5 shrink-0 transition-transform duration-300 ${
                          openSection[index] ? "rotate-180" : ""
                        }`}
                      />

                      <p className="font-semibold text-gray-800 text-sm md:text-base">
                        {chapter.chapterTitle}
                      </p>
                    </div>

                    <p className="text-xs md:text-sm text-gray-500 shrink-0">
                      {chapter.chapterContent.length} Lecture -{" "}
                      {CalculateChapterTime(chapter)}
                    </p>
                  </div>

                  {/* Lecture List */}
                  <ul
                    className={`bg-white px-5 transition-all duration-500 ease-in-out overflow-hidden ${
                      openSection[index]
                        ? "max-h-[1000px] py-3 opacity-100"
                        : "max-h-0 py-0 opacity-0"
                    }`}
                  >
                    {chapter.chapterContent.map((lecture, i) => (
                      <li
                        key={i}
                        className="flex items-center justify-between gap-4 py-3 border-b border-gray-100 last:border-b-0 hover:bg-green-50 transition-all duration-200 rounded-lg px-3 cursor-pointer group"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={assets.play_icon}
                            alt="play_icon"
                            className="w-4 h-4 shrink-0 group-hover:scale-110 transition-transform duration-200"
                          />

                          <p className="text-sm text-gray-700 font-medium group-hover:text-green-700 transition-colors">
                            {lecture.lectureTitle}
                          </p>
                        </div>

                        <div className="flex items-center gap-3 shrink-0">
                          {lecture.isPreviewFree && (
                            <p className="text-xs font-semibold text-green-700 bg-green-100 px-3 py-1 rounded-full border border-green-200">
                              Preview
                            </p>
                          )}

                          <p className="text-xs text-gray-500 font-medium whitespace-nowrap">
                            {humanizeDuration(
                              lecture.lectureDuration * 60 * 1000,
                              {
                                units: ["h", "m"],
                              },
                            )}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-8 bg-white rounded-xl border border-gray-200 shadow-sm p-5 md:p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-1 h-6 bg-green-600 rounded-full"></span>
              Course Description
            </h3>

            <p
              className="text-gray-600 text-sm md:text-base leading-7 text-justify rich-text"
              dangerouslySetInnerHTML={{
                __html: courseData.courseDescription,
              }}
            ></p>
          </div>
        </div>

        {/* Right Column */}
        <div className="relative z-10 w-full md:max-w-[380px] bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden">
          {/* Course details */}
        </div>
      </div>
    </>
  ) : (
    <Loading />
  );
};

export default CourseDetails;
