import { clerkClient } from "@clerk/express";
import Course from "../models/Course.js";
import { v2 as cloudinary } from "cloudinary";

// Update User Role to Educator
export const updateRoleToEducator = async (req, res) => {
  try {
    // Get the authenticated user's ID from Clerk
    const userId = req.auth.userId;

    // Update the user's public metadata to assign the educator role
    await clerkClient.users.updateUserMetadata(userId, {
      publicMetadata: {
        role: "educator",
      },
    });

    // Send a success response after updating the user role
    res.status(200).json({
      success: true,
      message:
        "Congratulations! Your account has been successfully upgraded to Educator. You can now create and manage your courses.",
    });
  } catch (error) {
    // Log the error for debugging purposes
    console.error("Update Role Error:", error);

    // Send an error response if the role update fails
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Add New Course
export const addCourse = async (req, res) => {
  try {
    // Extract course data from the request body
    const { courseData } = req.body;

    // Get the uploaded thumbnail image
    const imageFile = req.imageFile;

    // Get the authenticated educator's ID
    const educatorId = req.auth.userId;

    // Check whether a thumbnail image is attached
    if (!imageFile) {
      return res.json({
        success: false,
        message: "Course thumbnail image is required.",
      });
    }

    // Parse the course data received as a JSON string
    const parsedCourseData = JSON.parse(courseData);

    // Assign the authenticated educator as the course owner
    parsedCourseData.educator = educatorId;

    // Create a new course document in the database
    const newCourse = await Course.create(parsedCourseData);

    // Upload the course thumbnail to Cloudinary
    const imageUpload = await cloudinary.uploader.upload(imageFile.path);

    // Save the uploaded thumbnail URL to the course document
    newCourse.courseThumbnail = imageUpload.secure_url;

    // Save the updated course document
    await newCourse.save();

    // Send a success response
    res.json({
      success: true,
      message:
        "Course created successfully! You can now manage and publish your course.",
    });
  } catch (error) {
    // Handle unexpected errors
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// Get Courses Created by the Authenticated Educator
export const getEducatorCourses = async (req, res) => {
  try {
    // Get the authenticated educator's ID from Clerk
    const educatorId = req.auth.userId;

    // Retrieve all courses created by the educator
    const courses = await Course.find({ educator: educatorId });

    // Send the retrieved courses in the success response
    res.status(200).json({
      success: true,
      message: "Educator courses retrieved successfully.",
      courses,
    });

  } catch (error) {
    // Log the error for debugging purposes
    console.error("Get Educator Courses Error:", error);

    // Send an error response if course retrieval fails
    res.status(500).json({
      success: false,
      message: "Failed to retrieve educator courses. Please try again later.",
    });
  }
};
