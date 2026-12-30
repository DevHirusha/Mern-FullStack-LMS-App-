import express from "express";
import {
  getUserData,
  userEnrolledCourses,
} from "../controllers/userControllers.js";

// Initialize User Router
const userRouter = express.Router();

// Get authenticated user information
userRouter.get("/data", getUserData);

// Get authenticated user's enrolled courses
userRouter.get("/enrolled-courses", userEnrolledCourses);

// Export User Router
export default userRouter;
