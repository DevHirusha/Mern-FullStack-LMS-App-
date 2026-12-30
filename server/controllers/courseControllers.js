import Course from "../models/Course.js";


// Get All Published Courses
export const getAllCourse = async (req, res) => {
  try {
    // Retrieve all published courses from the database
    const courses = await Course.find({ isPublished: true })
      // Exclude unnecessary course content and enrolled student details
      .select("-courseContent -enrolledStudents")
      // Populate educator information
      .populate({
        path: "educator",
      });

    // Return the list of published courses
    res.status(200).json({
      success: true,
      message: "Published courses retrieved successfully.",
      courses,
    });
  } catch (error) {
    // Handle errors during course retrieval
    console.error("Get All Courses Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to retrieve published courses. Please try again later.",
    });
  }
};


// Get Course By ID
export const getCourseId = async (req, res) => {
  try {
    // Extract course ID from request parameters
    const { id } = req.params;

    // Retrieve course details and populate educator information
    const courseData = await Course.findById(id).populate({
      path: "educator",
    });

    // Check whether the requested course exists
    if (!courseData) {
      return res.status(404).json({
        success: false,
        message: "Course not found. Please check the course ID.",
      });
    }

    // Restrict access to non-preview lecture URLs
    courseData.courseContent.forEach((chapter) => {
      chapter.chapterContent.forEach((lecture) => {
        if (!lecture.isPreviewFree) {
          lecture.lectureUrl = "";
        }
      });
    });

    // Return the requested course details
    res.status(200).json({
      success: true,
      message: "Course details retrieved successfully.",
      courseData,
    });
  } catch (error) {
    // Handle errors during course retrieval
    console.error("Get Course By ID Error:", error.message);

    // Handle invalid MongoDB ObjectId errors
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid course ID provided.",
      });
    }

    res.status(500).json({
      success: false,
      message: "Unable to retrieve course details. Please try again later.",
    });
  }
};



