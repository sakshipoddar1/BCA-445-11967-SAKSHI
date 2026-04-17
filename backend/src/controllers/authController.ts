import { Request, Response, NextFunction } from "express";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const prisma = new PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey";

// Helper to generate Token
const generateToken = (userId: number) => {
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn: "30d" });
};

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
export const registerUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    // 1. Change 'name' to 'fullName' to match your Prisma Schema
    const { email, password, fullName, role } = req.body;

    // 2. Check if user already exists
    const userExists = await prisma.user.findUnique({
      where: { email },
    });

    if (userExists) {
      res.status(400).json({ error: "User already exists" });
      return;
    }

    // 3. Hash Password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 4. Create User
    const user = await prisma.user.create({
      data: {
        email,
        fullName,
        password: hashedPassword,
        role: role || "CUSTOMER",
      },
    });

    // 5. Send Response
    res.status(201).json({
      success: true,
      data: {
        id: user.id,
        fullName: user.fullName, // ✅ Fixed
        email: user.email,
        role: user.role,
        token: generateToken(user.id),
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
export const loginUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { email, password } = req.body;

    // 1. Find User
    const user = await prisma.user.findUnique({
      where: { email },
    });

    // 2. Check Password
    // ✅ Fixed: Added check for 'user.password' to ensure it isn't null
    if (
      user &&
      user.password &&
      (await bcrypt.compare(password, user.password))
    ) {
      res.status(200).json({
        success: true,
        data: {
          id: user.id,
          fullName: user.fullName, // ✅ Fixed
          email: user.email,
          role: user.role,
          staffRole: user.staffRole,
          token: generateToken(user.id),
        },
      });
    } else {
      res.status(401).json({ error: "Invalid email or password" });
    }
  } catch (error) {
    next(error);
  }
};
