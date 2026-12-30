import User from "../models/User.js";
import Stripe from "stripe";
import { Purchase } from "../models/Purchase.js";
import Course from "../models/Course.js";
import { CourseProgress } from "@models/CourseProgress.js";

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

// Purchase Course and Create Stripe Checkout Session
export const purchaseCourse = async (req, res) => {
  let newPurchase;

  try {
    // Retrieve course ID from request body
    const { courseId } = req.body;

    // Retrieve authenticated user's ID
    const userId = req.auth.userId;

    // Validate required course ID
    if (!courseId) {
      return res.status(400).json({
        success: false,
        message: "Course ID is required to proceed with the purchase.",
      });
    }

    // Fetch user and course information
    const userData = await User.findById(userId);
    const courseData = await Course.findById(courseId);

    // Validate user and course existence
    if (!userData || !courseData) {
      return res.status(404).json({
        success: false,
        message: "User or course information could not be found.",
      });
    }

    // Ensure the course is published
    if (!courseData.isPublished) {
      return res.status(400).json({
        success: false,
        message: "This course is currently unavailable for purchase.",
      });
    }

    // Calculate the final course price after discount
    const finalPrice =
      Number(courseData.coursePrice) *
      (1 - Number(courseData.discount || 0) / 100);

    // Validate the calculated purchase amount
    if (!Number.isFinite(finalPrice) || finalPrice <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid course pricing information.",
      });
    }

    // Check whether the user has already completed the purchase
    const existingPurchase = await Purchase.findOne({
      courseId: courseData._id,
      userId,
      status: "completed",
    });

    if (existingPurchase) {
      return res.status(409).json({
        success: false,
        message: "You have already purchased this course.",
      });
    }

    // Prepare purchase information
    const purchaseData = {
      courseId: courseData._id,
      userId,
      amount: Number(finalPrice.toFixed(2)),
    };

    // Create a pending purchase record
    newPurchase = await Purchase.create(purchaseData);

    // Initialize Stripe payment gateway
    const stripeInstance = new Stripe(process.env.STRIPE_SECRET_KEY);

    // Retrieve configured payment currency
    const currency = process.env.CURRENCY.toLowerCase();

    // Configure Stripe checkout line items
    const line_items = [
      {
        price_data: {
          currency,
          product_data: {
            name: courseData.courseTitle,
          },
          // Convert the course price into the smallest currency unit
          unit_amount: Math.round(Number(finalPrice.toFixed(2)) * 100),
        },
        quantity: 1,
      },
    ];

    // Create Stripe Checkout Session
    const session = await stripeInstance.checkout.sessions.create({
      success_url: `${process.env.CLIENT_URL}/loading/my-enrollments`,
      cancel_url: `${process.env.CLIENT_URL}/`,
      line_items,
      mode: "payment",
      metadata: {
        purchaseId: newPurchase._id.toString(),
      },
    });

    // Return Stripe Checkout URL to the frontend
    res.status(200).json({
      success: true,
      message: "Checkout session created successfully.",
      checkoutUrl: session.url,
    });
  } catch (error) {
    // Handle purchase and Stripe payment errors
    console.error("Purchase Course Error:", error.message);

    // Mark the purchase as failed if checkout creation fails
    if (newPurchase) {
      await Purchase.findByIdAndUpdate(newPurchase._id, {
        status: "failed",
      }).catch((updateError) => {
        console.error("Purchase Status Update Error:", updateError.message);
      });
    }

    res.status(500).json({
      success: false,
      message:
        "Unable to process your course purchase. Please try again later.",
    });
  }
};


// Update User Course Progress
export const updateUserCourseProgress = async (req, res) => {
  try {
    // Retrieve authenticated user's ID
    const userId = req.auth.userId;

    // Extract course and lecture IDs from request body
    const { courseId, lectureId } = req.body;

    // Validate required request parameters
    if (!courseId || !lectureId) {
      return res.status(400).json({
        success: false,
        message: "Course ID and lecture ID are required.",
      });
    }

    // Verify that the requested course exists
    const courseData = await Course.findById(courseId);

    if (!courseData) {
      return res.status(404).json({
        success: false,
        message: "Course not found. Please verify the course ID.",
      });
    }

    // Verify that the lecture belongs to the requested course
    const lectureExists = courseData.courseContent.some((chapter) =>
      chapter.chapterContent.some(
        (lecture) => lecture._id.toString() === lectureId
      )
    );

    if (!lectureExists) {
      return res.status(404).json({
        success: false,
        message: "Lecture not found in the requested course.",
      });
    }

    // Retrieve existing course progress for the authenticated user
    let progressData = await CourseProgress.findOne({
      userId,
      courseId,
    });

    // Check whether the lecture has already been completed
    if (progressData?.lectureCompleted.includes(lectureId)) {
      return res.status(200).json({
        success: true,
        message: "This lecture has already been completed.",
      });
    }

    // Create a new progress record or update existing progress
    if (progressData) {
      progressData.lectureCompleted.push(lectureId);
      await progressData.save();
    } else {
      await CourseProgress.create({
        userId,
        courseId,
        lectureCompleted: [lectureId],
      });
    }

    // Return successful progress update response
    res.status(200).json({
      success: true,
      message: "Lecture progress updated successfully.",
    });
  } catch (error) {
    // Handle errors during course progress updates
    console.error("Update Course Progress Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to update course progress. Please try again later.",
    });
  }
};

