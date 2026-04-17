import { Request, Response, NextFunction } from "express";
import cloudinary from "../config/cloudinary.js";
import { Readable } from "stream";

// Helper: Stream Upload to Cloudinary
const streamUpload = (buffer: Buffer) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "aura-jewellery", // Folder name in your Cloudinary Dashboard
      },
      (error, result) => {
        if (result) {
          resolve(result);
        } else {
          reject(error);
        }
      },
    );
    // Convert buffer to stream and pipe it
    Readable.from(buffer).pipe(stream);
  });
};

// @desc    Upload an Image
// @route   POST /api/upload
// @access  Private (Staff/Admin)
export const uploadImage = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    if (!req.file) {
      res.status(400).json({ error: "No image file provided" });
      return;
    }

    // Upload to Cloudinary
    const result: any = await streamUpload(req.file.buffer);

    res.status(200).json({
      success: true,
      message: "Image uploaded successfully",
      imageUrl: result.secure_url, // This is the URL you save in your Product/Category DB
      publicId: result.public_id,
    });
  } catch (error) {
    next(error);
  }
};
