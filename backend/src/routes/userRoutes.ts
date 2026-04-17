import express from "express";
import {
  authUser,
  registerCustomer,
  googleLogin,
  getUserProfile,
  createStaffUser,
} from "../controllers/userController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";
import { validateRequest } from "../middleware/validationMiddleware.js";
import {
  registerUserSchema,
  loginUserSchema,
} from "../validations/userValidation.js";

const router = express.Router();

// Public Routes
// Accessible at POST /api/users/register
router.post("/register", validateRequest(registerUserSchema), registerCustomer);

// Accessible at POST /api/users/login
router.post("/login", validateRequest(loginUserSchema), authUser);

// Accessible at POST /api/users/google
router.post("/google", googleLogin);

// Protected Routes
router.get("/profile", protect, getUserProfile);

// Admin Routes
router.post(
  "/",
  protect,
  authorize("SUPERADMIN", "STORE_MANAGER"),
  createStaffUser,
);

export default router;
