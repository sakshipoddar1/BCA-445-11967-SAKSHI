import { Request, Response, NextFunction } from "express";
import { prisma } from "../lib/prisma.js"; // Ensure this path is correct
import bcrypt from "bcrypt";
import { generateToken } from "../utils/jwt.js";
import { AuthRequest } from "../middleware/authMiddleware.js";
import { OAuth2Client } from "google-auth-library";

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

/**
 * @desc    Auth user & get token (Standard Login)
 * @route   POST /api/users/login
 */
export const authUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({ where: { email } });

    // Compare hashed password
    if (user && (await bcrypt.compare(password, user.password || ""))) {
      res.json({
        success: true,
        data: {
          id: user.id,
          fullName: user.fullName,
          email: user.email,
          role: user.role,
        },
        token: generateToken({
          id: user.id,
          email: user.email,
          role: user.role,
          staffRole: user.staffRole,
        }),
      });
    } else {
      res.status(401).json({ message: "Invalid email or password" });
    }
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Register a new Customer
 * @route   POST /api/users/register
 */
export const registerCustomer = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { fullName, email, password, phone } = req.body;

    const userExists = await prisma.user.findUnique({ where: { email } });
    if (userExists) {
      res.status(400).json({ message: "User already exists" });
      return;
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await prisma.user.create({
      data: {
        fullName,
        email,
        password: hashedPassword,
        phone,
        role: "CUSTOMER",
      },
    });

    res.status(201).json({
      success: true,
      data: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
      },
      token: generateToken({
        id: user.id,
        email: user.email,
        role: user.role,
        staffRole: user.staffRole,
      }),
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Login with Google
 * @route   POST /api/users/google
 */
export const googleLogin = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { token } = req.body;

    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    if (!payload || !payload.email) {
      res.status(400).json({ message: "Invalid Google Token" });
      return;
    }

    const { email, name } = payload;
    let user = await prisma.user.findUnique({ where: { email } });

    if (!user) {
      const randomPassword = Math.random().toString(36).slice(-8);
      const hashedPassword = await bcrypt.hash(randomPassword, 10);

      user = await prisma.user.create({
        data: {
          fullName: name || "Google User",
          email,
          password: hashedPassword,
          role: "CUSTOMER",
          isVerified: true,
        },
      });
    }

    res.json({
      success: true,
      data: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
      },
      token: generateToken({
        id: user.id,
        email: user.email,
        role: user.role,
        staffRole: user.staffRole,
      }),
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get User Profile
 * @route   GET /api/users/profile
 */
export const getUserProfile = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user?.id },
      select: {
        id: true,
        fullName: true,
        email: true,
        role: true,
        phone: true,
        addresses: true,
      },
    });

    if (user) {
      res.json({ success: true, data: user });
    } else {
      res.status(404).json({ message: "User not found" });
    }
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create a new Staff/Admin (Admin Only)
 * @route   POST /api/users
 */
export const createStaffUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { fullName, email, password, phone, role } = req.body;

    if (!["STAFF", "STORE_MANAGER", "SUPERADMIN"].includes(role)) {
      res.status(400).json({ message: "Invalid role specified" });
      return;
    }

    const userExists = await prisma.user.findUnique({ where: { email } });
    if (userExists) {
      res.status(400).json({ message: "User already exists" });
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        fullName,
        email,
        password: hashedPassword,
        phone,
        role: role as any,
        isVerified: true,
      },
    });

    res.status(201).json({
      success: true,
      message: `${role} created successfully`,
      data: { id: user.id, email: user.email, role: user.role },
    });
  } catch (error) {
    next(error);
  }
};
