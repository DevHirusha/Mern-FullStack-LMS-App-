import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./configs/db.js";
import { clerkWebhooks, stripeWebhooks } from "./controllers/webhooks.js";
import educatorRouter from "./routes/educatorRoute.js"
import { clerkMiddleware } from "@clerk/express";
import connectCloudinary from "./configs/cloud.js";
import courseRouter from "./routes/courseRoute.js";
import userRouter from "./routes/userRoute.js";

dotenv.config();

// Initialize the Express application
const app = express();

// Enable Cross-Origin Resource Sharing (CORS)
// Allows frontend applications running on different origins to access the backend
app.use(cors());

// Middleware to parse incoming JSON request bodies
app.use(express.json());
app.use(clerkMiddleware())

// Register user-related API routes
app.get("/", (req, res) => res.send("API Is Working"));
app.post("/clerk", express.json(), clerkWebhooks);
app.use('/api/educator',express.json(), educatorRouter)
app.use('/api/course', express.json(), courseRouter)
app.use('/api/user', express.json(), userRouter)
app.post('/stripe', express.raw({type : 'application/json'}), stripeWebhooks)

// Connect the application to MongoDB
await connectDB();
await connectCloudinary();

// Define the server port
const PORT = process.env.PORT || 5000;

// Start the Express server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
