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
