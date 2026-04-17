import jwt, { JwtPayload, SignOptions } from "jsonwebtoken";
import { Role, StaffRole } from "@prisma/client";

// Ensure this matches the secret in your middleware
const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey";
const JWT_EXPIRY = "7d";

export interface TokenPayload extends JwtPayload {
  userId: number; // ✅ We will use userId everywhere
  email: string;
  role: Role;
  staffRole?: StaffRole | null;
}

export const generateToken = (user: {
  id: number;
  email: string;
  role: Role;
  staffRole?: StaffRole | null;
}): string => {
  const payload: TokenPayload = {
    userId: user.id,
    email: user.email,
    role: user.role,
    staffRole: user.staffRole,
  };

  return jwt.sign(payload, JWT_SECRET, {
    expiresIn: JWT_EXPIRY,
  } as SignOptions);
};

// 3. Verify Token
export const verifyToken = (token: string): TokenPayload => {
  try {
    return jwt.verify(token, JWT_SECRET) as TokenPayload;
  } catch (err) {
    throw new Error("Invalid or expired token");
  }
};

// 4. Safe Decode (Doesn't throw error - useful for frontend checks or middleware)
export const safeDecode = (token: string): TokenPayload | null => {
  try {
    return jwt.verify(token, JWT_SECRET) as TokenPayload;
  } catch (err) {
    return null;
  }
};
