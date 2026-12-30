import mongoose from "mongoose";

// Define Course Progress Schema
const courseProgressSchema = new mongoose.Schema(
  {
    // Clerk ID of the enrolled student
    userId: {
      type: String,
      required: true,
    },

    // MongoDB ID of the enrolled course
    courseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      required: true,
    },

    // Indicates whether the entire course is completed
    completed: {
      type: Boolean,
      default: false,
    },

    // Stores IDs of completed lectures
    lectureCompleted: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
    minimize: false,
  },
);

// Prevent duplicate progress records for the same user and course
courseProgressSchema.index({ userId: 1, courseId: 1 }, { unique: true });

// Export Course Progress Model
export const CourseProgress = mongoose.model(
  "CourseProgress",
  courseProgressSchema,
);
