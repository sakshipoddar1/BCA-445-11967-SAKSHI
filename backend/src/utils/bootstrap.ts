import { Request, Response } from "express";
import { PrismaClient, Role, StaffRole } from "@prisma/client";
import { hashPassword } from "./hash.js";

const prisma = new PrismaClient();

export const bootstrapSuperAdmin = async (req: Request, res: Response) => {
  const { secret } = req.query;

  // 1. Security Check
  if (secret !== process.env.SUPERADMIN_SECRET) {
    return res.status(401).json({ message: "Unauthorized access" });
  }

  try {
    // 2. Check if ANY SuperAdmin already exists
    const exists = await prisma.user.findFirst({
      where: {
        role: Role.STAFF,
        staffRole: StaffRole.SUPERADMIN,
      },
    });

    if (exists) {
      return res.status(403).json({ message: "SuperAdmin already exists" });
    }

    // 3. Create Default Store
    // Switched to match simplified schema (name and location only)
    const hq = await prisma.store.upsert({
      where: { id: 1 }, // Using ID for stability in simplified schema
      update: {},
      create: {
        id: 1,
        name: "Jewels Headquarters",
        location: "Rajgangpur, Odisha",
      },
    });

    // 4. Create the User
    const { email, password, fullName } = req.body;

    // Simple validation
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }

    const hashedPassword = await hashPassword(password);

    const superAdmin = await prisma.user.create({
      data: {
        fullName: fullName || "Super Admin",
        email: email,
        password: hashedPassword,
        phone: "0000000000",
        isVerified: true,
        role: Role.STAFF,
        staffRole: StaffRole.SUPERADMIN,
        // storeId is removed here because Choice 1 Schema
        // does not have storeId in the User model.
      },
    });

    return res.status(201).json({
      message: "SuperAdmin created successfully",
      data: {
        id: superAdmin.id,
        email: superAdmin.email,
        role: superAdmin.role,
        staffRole: superAdmin.staffRole,
      },
    });
  } catch (error) {
    console.error("Bootstrap Error:", error);
    return res.status(500).json({ message: "Bootstrap failed", error });
  }
};
