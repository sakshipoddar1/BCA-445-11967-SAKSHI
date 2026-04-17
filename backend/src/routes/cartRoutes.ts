import express from "express";
import {
  getCart,
  addToCart,
  removeFromCart,
  getWishlist,
  toggleWishlist,
} from "../controllers/cartController.js";
import { protect } from "../middleware/authMiddleware.js";
import { validateRequest } from "../middleware/validationMiddleware.js";
import {
  addToCartSchema,
  toggleWishlistSchema,
} from "../validations/cartValidation.js";

const router = express.Router();

// --- Cart Routes ---
router.get("/cart", protect, getCart);
router.post("/cart/add", protect, validateRequest(addToCartSchema), addToCart);
router.delete("/cart/:itemId", protect, removeFromCart);

// --- Wishlist Routes ---
router.get("/wishlist", protect, getWishlist);
router.post(
  "/wishlist/toggle",
  protect,
  validateRequest(toggleWishlistSchema),
  toggleWishlist,
);

export default router;
