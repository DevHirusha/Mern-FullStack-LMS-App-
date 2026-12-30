import User from "../models/User.js"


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
