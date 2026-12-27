import { clerkClient} from "@clerk/express";

// Middleware to Protect Educator Routes
export const protectEducator = async (req, res, next) => {
  try {
    // Get the authenticated user's ID from Clerk
    const userId = req.auth.userId;

    // Retrieve the user's details from Clerk
    const response = await clerkClient.users.getUser(userId);

    // Verify whether the authenticated user has the educator role
    if (response.publicMetadata.role !== "educator") {
      return res.status(403).json({
        success: false,
        message: "Access denied. Only authorized educators can access this resource.",
      });
    }

    // Allow the request to proceed if the user is an educator
    next();

  } catch (error) {
    // Log the error for debugging purposes
    console.error("Educator Authorization Error:", error);

    // Send an error response if authorization fails
    res.status(500).json({
      success: false,
      message: "An unexpected error occurred while verifying educator permissions.",
    });
  }
};