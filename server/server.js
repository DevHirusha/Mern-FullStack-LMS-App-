import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./configs/db.js";
import { clerkWebhooks } from "./controllers/webhooks.js";

dotenv.config();

// Initialize the Express application
const app = express();

// Enable Cross-Origin Resource Sharing (CORS)
// Allows frontend applications running on different origins to access the backend
app.use(cors());

// Middleware to parse incoming JSON request bodies
app.use(express.json());

// Register user-related API routes
app.get("/", (req, res) => res.send("API Is Working"));
app.post("/clerk", express.json(), clerkWebhooks);

// Connect the application to MongoDB
await connectDB();

// Define the server port
const PORT = process.env.PORT || 5000;

// Start the Express server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
