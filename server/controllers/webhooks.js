import { Webhook } from "svix";
import User from "../models/User.js";

// Handle Clerk webhook events
export const clerkWebhooks = async (req, res) => {
  try {
    // Initialize Svix webhook using the Clerk webhook secret
    const whook = new Webhook(process.env.CLERK_WEBHOOKS_SECRET);

    // Verify the webhook signature to ensure the request is authentic
    await whook.verify(JSON.stringify(req.body), {
      "svix-id": req.headers["svix-id"],
      "svix-timestamp": req.headers["svix-timestamp"],
      "svix-signature": req.headers["svix-signature"],
    });

    // Extract event data and event type from the request body
    const { data, type } = req.body;

    // Handle different Clerk webhook events
    switch (type) {
      // Create a new user when they sign up through Clerk
      case "user.created": {
        const userData = {
          _id: data._id,
          email: data.email_addresses[0].email_address,
          name: data.first_name + " " + data.last_name,
          imageUrl: data.imageUrl,
        };

        // Save the new user in MongoDB
        await User.create(userData);

        // Send a successful response
        res.json({});
        break;
      }

      // Update existing user details when their Clerk profile changes
      case "user.updated": {
        const userData = {
          email: data.email_address[0].email_address,
          name: data.first_name + " " + data.last_name,
          imageUrl: data.imageUrl,
        };

        // Find the user by ID and update their information
        await User.findByIdAndUpdate(data.id, userData);

        // Send a successful response
        res.json({});
        break;
      }

      // Delete the user from MongoDB when their Clerk account is deleted
      case "user.deleted": {
        await User.findByIdAndDelete(data.id);

        // Send a successful response
        res.json({});
        break;
      }

      // Ignore unsupported webhook events
      default:
        break;
    }
  } catch (error) {
    // Handle webhook verification or database errors
    res.json({ success: false, message: error.message });
  }
};
