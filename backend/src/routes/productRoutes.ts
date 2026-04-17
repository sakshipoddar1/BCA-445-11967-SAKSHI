import express from "express";
import {
  getProducts,
  getProductById,
  getProductBySlug,
  createProduct,
  deleteProduct,
  updateProduct,
} from "../controllers/productController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public Routes
router.get("/", getProducts);
router.get("/slug/:slug", getProductBySlug);
router.get("/:id", getProductById);

// Protected Admin/Staff Routes
router.post(
  "/",
  protect,
  authorize("SUPERADMIN", "STORE_MANAGER", "STAFF"),
  createProduct,
);

router.put(
  "/:id",
  protect,
  authorize("SUPERADMIN", "STORE_MANAGER"),
  updateProduct,
);

router.delete("/:id", protect, authorize("SUPERADMIN"), deleteProduct);

export default router;
