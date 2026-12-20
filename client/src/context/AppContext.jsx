import { useNavigate } from "react-router-dom";
import { dummyCourses } from "../assets/assets";
import { createContext, useEffect, useState } from "react";
import humanizeDuration from "humanize-duration";

export const AppContext = createContext();

export const AppContextProvider = (props) => {
  const currency = import.meta.env.VITE_CURRENCY;

  const navigate = useNavigate();

  const [allCourse, setAllCourse] = useState([]);
  const [isEducator, setIsEducator] = useState(true);
  const [enrolledCourse, setEnrolledCourse] = useState([]);

  //Fetch all Courses
  const fetchAllCourses = async () => {
    setAllCourse(dummyCourses);
  };

  //Function to calculate average rating of course
  const calculateRating = (course) => {
    if (course.courseRatings.length == 0) {
      return 0;
    }
    let totalRating = 0;
    course.courseRatings.forEach((rating) => {
      totalRating += rating.rating;
    });
    return totalRating / course.courseRatings.length;
  };

  // Function to calculate the total duration of a chapter

  const CalculateChapterTime = (chapter) => {
    let time = 0;
    chapter.chapterContent.map((lecture) => (time += lecture.lectureDuration));
    return humanizeDuration(time * 60 * 1000, { units: ["h", "m"] });
  };

  // Function to calculate the total duration of the course
  const CalculateCourseDuration = (duration) => {
    let time = 0;
    duration.courseContent.map((chapter) =>
      chapter.chapterContent.map(
        (lecture) => (time += lecture.lectureDuration),
      ),
    );
    return humanizeDuration(time * 60 * 1000, { units: ["h", "m"] });
  };
  // Function to calculate the total number of lectures in the course
  const CalculateNoOfLectures = (course) => {
    let totalLecture = 0;
    course.courseContent.forEach((chapter) => {
      if (Array.isArray(chapter.chapterContent)) {
        totalLecture += chapter.chapterContent.length;
      }
    });
    return totalLecture;
  };

  //Fetch User Enrolled Courses
  const FetchEnrolledCourse = async () => {
       setEnrolledCourse(dummyCourses)
  }

  useEffect(() => {
    fetchAllCourses();
    setEnrolledCourse();
     FetchEnrolledCourse();
  }, []);
  const value = {
    currency,
    allCourse,
    calculateRating,
    navigate,
    isEducator,
    setIsEducator,
    CalculateChapterTime,
    CalculateCourseDuration,
    CalculateNoOfLectures,
    enrolledCourse,
    FetchEnrolledCourse
  };

  return (
    <AppContext.Provider value={value}>{props.children}</AppContext.Provider>
  );
};
