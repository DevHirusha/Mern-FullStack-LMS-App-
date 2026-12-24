import { clerkClient } from "@clerk/express";

// Update the user's role to educator in Clerk public metadata

export const updateRoleToEducator = async (req, res) => {
  try {
    const userId = req.auth.userId;

    await clerkClient.users.updateUserMetadata(userId, {
      publicMetadata: {
        role: "educator",
      },
    });

    res.status(200).json({
      success: true,
      message:
        "You're now an educator! Start creating and publishing your courses.",
    });
  } catch (error) {
    console.error("Update Role Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
