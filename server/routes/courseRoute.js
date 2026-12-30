import express from "express";
import { getAllCourse, getCourseId } from "../controllers/courseControllers.js";

// Initialize Course Router
const courseRouter = express.Router();

// Get all published courses
courseRouter.get("/all", getAllCourse);

// Get course details by ID
courseRouter.get("/:id", getCourseId);

// Export Course Router
export default courseRouter;
