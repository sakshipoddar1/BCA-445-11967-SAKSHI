// src/controllers/webhook.controller.ts
import Stripe from "stripe";
import { Request, Response } from "express";
import { prisma } from "../lib/prisma.js";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
  apiVersion: "2023-10-16",
});

// You will get this secret from the Stripe Dashboard later
const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET as string;

export const stripeWebhookHandler = async (req: Request, res: Response) => {
  const sig = req.headers["stripe-signature"];

  if (!sig || Array.isArray(sig)) {
    res.status(400).send("Webhook Error: Missing stripe signature");
    return;
  }

  let event;

  try {
    // CRITICAL: req.body here MUST be a raw Buffer, not parsed JSON!
    event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
  } catch (err: any) {
    console.error(`⚠️  Webhook signature verification failed.`, err.message);
    res.status(400).send(`Webhook Error: ${err.message}`);
    return;
  }

  // Handle the specific events we care about
  try {
    switch (event.type) {
      case "payment_intent.succeeded":
        const paymentIntent = event.data.object as Stripe.PaymentIntent;
        const orderId = paymentIntent.metadata.orderId;

        if (orderId) {
          // Update the database to mark the order as PAID
          await prisma.order.update({
            where: { id: Number(orderId) },
            data: {
              paymentStatus: "PAID",
              status: "PROCESSING", // Move status from PENDING_PAYMENT to PROCESSING
            },
          });
          console.log(`Order ${orderId} successfully paid!`);
        }
        break;

      case "payment_intent.payment_failed":
        const failedIntent = event.data.object as Stripe.PaymentIntent;
        const failedOrderId = failedIntent.metadata.orderId;

        if (failedOrderId) {
          // Update the database to mark as failed
          await prisma.order.update({
            where: { id: Number(failedOrderId) },
            data: {
              paymentStatus: "FAILED",
              status: "CANCELLED", // Or keep it pending and let them retry
            },
          });

          // Optional: You might want to write logic here to re-add the
          // stock to your inventory since the order failed.
          console.log(`Order ${failedOrderId} payment failed.`);
        }
        break;

      default:
        console.log(`Unhandled event type ${event.type}`);
    }

    // Acknowledge receipt of the event
    res.status(200).json({ received: true });
  } catch (dbError) {
    console.error("Database error in webhook:", dbError);
    res.status(500).send("Internal Server Error");
  }
};
