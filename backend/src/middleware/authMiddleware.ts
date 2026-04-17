import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { prisma } from "../lib/prisma.js";
import { TokenPayload } from "../utils/jwt.js";

const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey";

export interface AuthRequest extends Request {
  user?: {
    id: number;
    email: string;
    role: string;
    staffRole?: string | null;
  };
}

export const protect = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  let token;

  if (req.headers.authorization?.startsWith("Bearer")) {
    try {
      token = req.headers.authorization.split(" ")[1];

      // ✅ FIX: Use 'userId' to match the generator
      const decoded = jwt.verify(token, JWT_SECRET) as TokenPayload;

      const user = await prisma.user.findUnique({
        where: { id: decoded.userId }, // ✅ Match 'userId'
        select: {
          id: true,
          email: true,
          role: true,
          staffRole: true,
        },
      });

      if (!user) {
        res.status(401).json({ error: "Not authorized, user not found" });
        return;
      }

      req.user = user as any;
      return next();
    } catch (error) {
      console.error("JWT Error:", error);
      res.status(401).json({ error: "Token expired or invalid" });
      return;
    }
  }

  if (!token) {
    res.status(401).json({ error: "No token provided" });
    return;
  }
};

// RBAC Middleware
export const authorize = (...roles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({ error: "Authentication required" });
    }

    // Check if the user's role is in the allowed list
    // Example: authorize("SUPERADMIN", "STORE_MANAGER")
    const hasPermission = roles.includes(req.user.role);

    if (!hasPermission) {
      return res.status(403).json({
        error: `Access denied. Role ${req.user.role} is not authorized.`,
      });
    }
    next();
  };
};
