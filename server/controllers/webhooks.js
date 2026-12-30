import { Webhook } from "svix";
import User from "../models/User.js";
import Stripe from "stripe";
import { Purchase } from "../models/Purchase.js";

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

const stripeInstanse = new Stripe(process.env.STRIPE_WEBHOOK_SECRET_KEY);
export const stripeWebhooks = async (req, res) => {
  const sig = req.headers["stripe-signature"];

  let event;
  try {
    event = Stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET_KEY,
    );
  } catch (error) {
    res.status(400).send(`Webhook Error: ${error.message}`);
  }
  switch (event.type) {
    case "payment_intent.succeeded":
      const paymentIntent = event.data.object;
      const paymentIntentId = paymentIntent.id;

      const session = await stripeInstanse.checkout.sessions.list({
        payment_intent: paymentIntentId,
      });
      const { purchaseId } = session.data[0].metadata;
      const purchaseData = await Purchase.findById(purchaseId);
      const userData = await User.findById(purchaseData.userId);
      const courseData = await Course.findById(
        purchaseData.courseId.toString(),
      );
      courseData.enrolledStudents.push(userData);
      await courseData.save();
      userData.enrolledCourses.push(courseData._id);
      await userData.save();

      purchaseData.status = "completed";
      await purchaseData.save();
      break;
    case "payment_intent.payment_failed": {
      const paymentIntent = event.data.object;
      const paymentIntentId = paymentIntent.id;

      const session = await stripeInstanse.checkout.sessions.list({
        payment_intent: paymentIntentId,
      });
      const { purchaseId } = session.data[0].metadata;
      const purchaseData = await Purchase.findById(purchaseId);
      purchaseData.status = "failed";
      await purchaseData.save();
      break;
    }
    default:
      console.log(`Unhandled event type ${event.type}`);
  }
  res.json({ received: true });
};
