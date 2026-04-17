import express from "express";
import {
  addInventory,
  getStockLevel,
  transferStock,
  updateStock,
} from "../controllers/inventoryController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";
import { validateRequest } from "../middleware/validationMiddleware.js";
import {
  addInventorySchema,
  transferInventorySchema,
} from "../validations/inventoryValidation.js";

const router = express.Router();

// Public: Check stock (e.g., "Only 3 left!")
router.get("/stock/:variantId", getStockLevel);
router.put("/:id", protect, authorize("STAFF"), updateStock);

// Protected: Staff/Admin Management
router.post(
  "/add",
  protect,
  authorize("STAFF"), // Staff can add stock (or restrict to INVENTORY_MANAGER)
  validateRequest(addInventorySchema),
  addInventory,
);

router.post(
  "/transfer",
  protect,
  authorize("STAFF"),
  validateRequest(transferInventorySchema),
  transferStock,
);

export default router;
