import express from "express";
import {
  getUserData,
  purchaseCourse,
  userEnrolledCourses,
} from "../controllers/userControllers.js";

// Initialize User Router
const userRouter = express.Router();

// Get authenticated user information
userRouter.get("/data", getUserData);

// Get authenticated user's enrolled courses
userRouter.get("/enrolled-courses", userEnrolledCourses);

// Purchase a course and create Stripe Checkout Session
userRouter.post("/purchase", purchaseCourse);

// Export User Router
export default userRouter;
