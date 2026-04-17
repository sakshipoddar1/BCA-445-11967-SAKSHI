import express from "express";
import {
  createStore,
  getAllStores,
  getStoreById,
} from "../controllers/storeController.js";
import { createStoreSchema } from "../validations/store.validation.js";
import { validateRequest } from "../middleware/validationMiddleware.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

// 1. Get All Stores (Protected: Any Staff can see list of stores)
router.get("/", protect, authorize("STAFF"), getAllStores);

// 2. Get Single Store (Protected: Any Staff)
router.get("/:id", protect, authorize("STAFF"), getStoreById);

// 3. Create Store (Restricted: SUPERADMIN only)
router.post(
  "/",
  protect,
  authorize("STAFF"), // Must be Staff first
  // Then we need to check if they are SUPERADMIN.
  // Since 'authorize' handles roles, we can check strict permissions here or rely on the RBAC logic inside authorize.
  // For now, let's assume authorize("STAFF") lets them in, but we want only SUPERADMIN.
  // Ideally, update your authorize middleware to handle sub-roles, or add a specific check:
  (req, res, next) => {
    if ((req as any).user.staffRole !== "SUPERADMIN") {
      return res.status(403).json({ error: "SuperAdmin access required" });
    }
    next();
  },
  validateRequest(createStoreSchema),
  createStore,
);

export default router;
