import User from "../models/User.js";

// Get Authenticated User Data
export const getUserData = async (req, res) => {
  try {
    // Retrieve the authenticated user's ID
    const userId = req.auth.userId;

    // Find the user by their ID
    const user = await User.findById(userId);

    // Check whether the user exists
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found. Please verify your account.",
      });
    }

    // Return authenticated user information
    res.status(200).json({
      success: true,
      message: "User data retrieved successfully.",
      user,
    });
  } catch (error) {
    // Handle errors during user data retrieval
    console.error("Get User Data Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to retrieve user data. Please try again later.",
    });
  }
};

// Get User Enrolled Courses With Lecture Access
export const userEnrolledCourses = async (req, res) => {
  try {
    // Retrieve the authenticated user's ID
    const userId = req.auth.userId;

    // Fetch user details and populate enrolled course information
    const userData = await User.findById(userId).populate({
      path: "enrolledCourses",
    });

    // Check whether the user exists
    if (!userData) {
      return res.status(404).json({
        success: false,
        message: "User not found. Please verify your account.",
      });
    }

    // Return the user's enrolled courses
    res.status(200).json({
      success: true,
      message: "Enrolled courses retrieved successfully.",
      enrolledCourses: userData.enrolledCourses,
    });
  } catch (error) {
    // Handle errors during enrolled course retrieval
    console.error("User Enrolled Courses Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to retrieve enrolled courses. Please try again later.",
    });
  }
};
