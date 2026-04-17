import express from "express";
import { uploadImage } from "../controllers/uploadController.js";
import { upload } from "../middleware/uploadMiddleware.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post(
  "/",
  protect,
  authorize("STAFF"), // Only staff should upload product images
  upload.single("image"), // 'image' is the key name expected in the form-data
  uploadImage,
);

export default router;
