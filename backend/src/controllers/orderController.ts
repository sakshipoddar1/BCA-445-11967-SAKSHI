import { Request, Response, NextFunction } from "express";
import { prisma } from "../lib/prisma.js";
import { OrderStatus, OrderType, PaymentMethod } from "@prisma/client";
import { AuthRequest } from "../middleware/authMiddleware.js";
import Stripe from "stripe";

// Initialize Stripe (Ensure STRIPE_SECRET_KEY is in your .env)
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
  apiVersion: "2023-10-16", // Update to your installed API version if different
});

// ==========================================
// 1. COD / DIRECT ORDER CREATION
// ==========================================
// @desc    Create New Order (Primarily for Cash on Delivery)
// @route   POST /api/orders
// @access  Private (Requires User ID)
export const createOrder = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { items, totalAmount, shippingAddress, paymentMethod } = req.body;

    if (!req.user) {
      res
        .status(401)
        .json({ error: "User must be logged in to place an order" });
      return;
    }

    // Generate a unique order number (e.g., ORD-123456)
    const orderNumber = `ORD-${Math.floor(100000 + Math.random() * 900000)}`;

    // Start Transaction (Create Order + Update Stock)
    const orderResult = await prisma.$transaction(async (tx) => {
      // Step A: Create the Order
      const newOrder = await tx.order.create({
        data: {
          orderNumber: orderNumber,
          userId: req.user!.id,
          type: OrderType.ONLINE,
          status: OrderStatus.PENDING_PAYMENT,
          paymentMethod: paymentMethod || PaymentMethod.COD,
          paymentStatus:
            paymentMethod === PaymentMethod.COD ? "PENDING" : "PAID",
          shippingAddress: shippingAddress,
          subtotal: totalAmount,
          taxTotal: 0,
          totalAmount: totalAmount,
          items: {
            create: items.map((item: any) => ({
              variantId: item.variantId,
              quantity: item.quantity,
              price: item.price,
            })),
          },
        },
        include: { items: true },
      });

      // Step B: Deduct Stock
      for (const item of items) {
        await tx.productVariant.update({
          where: { id: item.variantId },
          data: {
            stock: {
              decrement: item.quantity,
            },
          },
        });
      }

      return newOrder;
    });

    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      data: orderResult,
    });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// 2. STRIPE ONLINE PAYMENT INTENT
// ==========================================
// @desc    Create Stripe Payment Intent & Pending Order
// @route   POST /api/orders/create-payment-intent
// @access  Private
export const createPaymentIntent = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { items, totalAmount, shippingAddress, customerEmail } = req.body;

    if (!req.user) {
      res.status(401).json({ error: "User must be logged in to pay" });
      return;
    }

    // =================================================================
    // NEW: VERIFY ITEMS EXIST BEFORE TRANSACTION
    // =================================================================
    // Extract all variantIds from the incoming cart
    const variantIds = items.map((item: any) => item.variantId);

    // Find how many of these actually exist in the database
    const existingVariants = await prisma.productVariant.findMany({
      where: { id: { in: variantIds } },
    });

    // If the count doesn't match, the cart contains deleted/stale items
    if (existingVariants.length !== variantIds.length) {
      res.status(400).json({
        error:
          "Some items in your cart are no longer available. Please clear your cart and try again.",
      });
      return;
    }
    // =================================================================

    // Generate Order Number
    const orderNumber = `ORD-${Math.floor(100000 + Math.random() * 900000)}`;

    // Create the PENDING order and deduct stock in a transaction
    const orderResult = await prisma.$transaction(async (tx) => {
      const newOrder = await tx.order.create({
        data: {
          orderNumber,
          userId: req.user!.id,
          type: OrderType.ONLINE,
          status: OrderStatus.PENDING_PAYMENT,
          paymentMethod: PaymentMethod.ONLINE,
          paymentStatus: "PENDING",
          shippingAddress: shippingAddress,
          subtotal: totalAmount,
          taxTotal: 0,
          totalAmount: totalAmount,
          items: {
            create: items.map((item: any) => ({
              variantId: item.variantId,
              quantity: item.quantity,
              price: item.price,
            })),
          },
        },
      });

      // Deduct Stock
      for (const item of items) {
        await tx.productVariant.update({
          where: { id: item.variantId },
          data: {
            stock: { decrement: item.quantity },
          },
        });
      }

      return newOrder;
    });

    // Create the Stripe Payment Intent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(totalAmount * 100), // Crucial: Ensures integer for Stripe
      currency: "inr",
      automatic_payment_methods: {
        enabled: true, // Enables UPI, Cards, etc. based on Dashboard config
      },
      receipt_email: customerEmail || req.user.email,
      metadata: {
        orderId: orderResult.id.toString(), // Store to verify in webhooks
        orderNumber: orderNumber,
      },
    });

    res.status(200).json({
      clientSecret: paymentIntent.client_secret,
      orderId: orderResult.id,
    });
  } catch (error) {
    console.error("Stripe Intent Error:", error);
    next(error);
  }
};

// ==========================================
// 3. GET ALL ORDERS (ADMIN)
// ==========================================
// @desc    Get All Orders (Admin/Staff)
// @route   GET /api/orders
// @access  Private/Admin
export const getAllOrders = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const orders = await prisma.order.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        user: { select: { email: true, fullName: true } },
        items: true,
      },
    });
    res.json({ success: true, data: orders });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// 4. GET LOGGED IN USER'S ORDERS
// ==========================================
// @desc    Get Logged In User's Orders
// @route   GET /api/orders/myorders
// @access  Private
export const getMyOrders = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) => {
  try {
    // STRICT CHECK: Ensure both req.user AND req.user.id exist.
    // If your user object uses '_id' from MongoDB, change this to req.user._id
    if (!req.user || !req.user.id) {
      res
        .status(401)
        .json({ error: "Authentication required or invalid token payload" });
      return;
    }

    const orders = await prisma.order.findMany({
      where: {
        userId: req.user.id, // This is now guaranteed to not be undefined
      },
      include: {
        items: {
          include: {
            variant: {
              include: { product: true },
            },
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    res.json({ success: true, data: orders });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// 5. GET SINGLE ORDER BY ID
// ==========================================
// @desc    Get Single Order by ID
// @route   GET /api/orders/:id
// @access  Private
export const getOrderById = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    const order = await prisma.order.findUnique({
      where: { id: Number(id) },
      include: {
        items: { include: { variant: { include: { product: true } } } },
      },
    });

    if (!order) {
      res.status(404).json({ error: "Order not found" });
      return;
    }
    res.json({ success: true, data: order });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// 6. UPDATE ORDER STATUS (ADMIN)
// ==========================================
// @desc    Update Order Status
// @route   PUT /api/orders/:id/status
// @access  Private/Admin
export const updateOrderStatus = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    const { status, paymentStatus } = req.body;

    // Build the data object dynamically based on what was passed
    const updateData: any = {};
    if (status) updateData.status = status;
    if (paymentStatus) updateData.paymentStatus = paymentStatus;

    const updatedOrder = await prisma.order.update({
      where: { id: Number(id) },
      data: updateData,
    });

    res.json({ success: true, data: updatedOrder });
  } catch (error) {
    next(error);
  }
};

// ==========================================
// 7. SECURE PAYMENT VERIFICATION
// ==========================================
// @desc    Verify Stripe Payment and Update Order
// @route   POST /api/orders/verify-payment
// @access  Private
export const verifyPayment = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { paymentIntentId } = req.body;

    if (!paymentIntentId) {
      res.status(400).json({ error: "Payment Intent ID is required" });
      return;
    }

    // 1. Ask Stripe directly for the real status (prevents frontend spoofing)
    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);

    if (paymentIntent.status !== "succeeded") {
      res.status(400).json({ error: "Payment was not successful on Stripe" });
      return;
    }

    // 2. Extract the orderId from the metadata we attached during creation
    const orderId = paymentIntent.metadata.orderId;

    if (!orderId) {
      res
        .status(404)
        .json({ error: "Order metadata missing from payment intent" });
      return;
    }

    // 3. Update the database securely
    const updatedOrder = await prisma.order.update({
      where: { id: Number(orderId) },
      data: {
        paymentStatus: "PAID",
        status: "PROCESSING", // Move order to processing state
      },
    });

    res.json({ success: true, data: updatedOrder });
  } catch (error) {
    console.error("Payment Verification Error:", error);
    next(error);
  }
};
