import express from "express";
import {
  createOrder,
  getMyOrders,
  getOrderById,
  getAllOrders,
  updateOrderStatus,
  createPaymentIntent,
} from "../controllers/orderController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";
import { validateRequest } from "../middleware/validationMiddleware.js";
import {
  createOrderSchema,
  updateOrderStatusSchema,
} from "../validations/orderValidation.js";
import { verifyPayment } from "../controllers/orderController.js";

const router = express.Router();

// --- Customer Routes ---

// 1. SPECIFIC ROUTES (Must go first!)
router.post("/create-payment-intent", protect, createPaymentIntent);
router.get("/myorders", protect, getMyOrders);

// 2. ROOT ROUTES
router.post("/", protect, validateRequest(createOrderSchema), createOrder);

// GET /api/orders - Fetch all orders across the business (Staff/Admin)
router.get(
  "/",
  protect,
  authorize("SUPERADMIN", "STORE_MANAGER", "SALES_ASSOCIATE", "STAFF"),
  getAllOrders,
);

router.post("/create-payment-intent", protect, createPaymentIntent);
router.post("/verify-payment", protect, verifyPayment); // <-- ADD THIS
router.get("/myorders", protect, getMyOrders);

// 3. DYNAMIC ROUTES (Must go at the very bottom!)
// If these are above specific routes, "/myorders" will be treated as an ":id"
router.get("/:id", protect, getOrderById);

// PUT /api/orders/:id/status
router.put(
  "/:id/status",
  protect,
  authorize("SUPERADMIN", "STORE_MANAGER", "SALES_ASSOCIATE", "STAFF"),
  validateRequest(updateOrderStatusSchema),
  updateOrderStatus,
);

export default router;
