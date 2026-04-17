import { Request, Response, NextFunction } from "express";
import { Prisma } from "@prisma/client";
import { errorResponse } from "./responseHandler.js";

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  console.error("🔥 Error:", err);

  // 1. Prisma Unique Constraint (e.g., Email already exists)
  if (err.code === "P2002") {
    const target = (err.meta?.target as string[]) || "Field";
    return errorResponse(res, `Duplicate entry for ${target}`, 409);
  }

  // 2. Prisma Record Not Found
  if (err.code === "P2025") {
    return errorResponse(res, "Record not found", 404);
  }

  // 3. JWT Errors
  if (err.name === "JsonWebTokenError") {
    return errorResponse(res, "Invalid token", 401);
  }
  if (err.name === "TokenExpiredError") {
    return errorResponse(res, "Token expired", 401);
  }

  // 4. Default Server Error
  const message =
    process.env.NODE_ENV === "development"
      ? err.message
      : "Internal Server Error";
  return errorResponse(res, message, 500);
};

export const notFoundHandler = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  errorResponse(res, `Not Found - ${req.originalUrl}`, 404);
};
