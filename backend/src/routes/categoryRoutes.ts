import express from "express";
import {
  getCategories,
  createCategory,
  deleteCategory,
  getCollections,
  createCollection,
} from "../controllers/categoryController.js";
import { validateRequest } from "../middleware/validationMiddleware.js";
import {
  createCategorySchema,
  createCollectionSchema,
} from "../validations/categoryValidation.js";
import { protect, authorize } from "../middleware/authMiddleware.js";
import { auth } from "google-auth-library";

const router = express.Router();

// --- Categories ---
router.get("/categories", getCategories);
router.post(
  "/categories",
  protect,
  authorize("SUPERADMIN", "STORE_MANAGER", "STAFF"),
  validateRequest(createCategorySchema),
  createCategory,
);

router.delete("/categories/:id", deleteCategory);

// --- Collections ---
router.get("/collections", getCollections);
router.post(
  "/collections",
  protect,
  authorize("SUPERADMIN", "STORE_MANAGER", "STAFF"),
  validateRequest(createCollectionSchema),
  createCollection,
);

export default router;
