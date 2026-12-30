import mongoose from "mongoose";

// Define Purchase Schema
const purchaseSchema = new mongoose.Schema(
  {
    // Reference to the purchased course
    courseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      required: true,
    },

    // ID of the user who purchased the course
    userId: {
      type: String,
      ref: "User",
      required: true,
    },

    // Total amount paid for the course
    amount: {
      type: Number,
      required: true,
      min: 0,
    },

    // Payment transaction status
    status: {
      type: String,
      enum: ["pending", "completed", "failed"],
      default: "pending",
    },
  },
  {
    timestamps: true,
  },
);

// Export Purchase Model
export const Purchase = mongoose.model("Purchase", purchaseSchema);
