import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { asyncHandler } from "../middleware/asyncHandler.js";
import {
  successResponse,
  errorResponse,
} from "../middleware/responseHandler.js";

const prisma = new PrismaClient();

// @desc    Create a new Store
// @route   POST /api/stores
export const createStore = asyncHandler(async (req: Request, res: Response) => {
  // Check for existing store by name instead of code
  const existingStore = await prisma.store.findFirst({
    where: { name: req.body.name },
  });

  if (existingStore) {
    return errorResponse(res, "Store with this name already exists", 409);
  }

  const store = await prisma.store.create({
    data: {
      name: req.body.name,
      location: req.body.location,
    },
  });

  return successResponse(res, store, "Store created successfully", 201);
});

// @desc    Get all Stores
// @route   GET /api/stores
export const getAllStores = asyncHandler(
  async (req: Request, res: Response) => {
    const stores = await prisma.store.findMany({
      // Removed orderBy createdAt because it doesn't exist on the Store model
      include: {
        _count: {
          select: { items: true }, // Matches the 'items' relation in your schema
        },
      },
    });
    return successResponse(res, stores);
  },
);

// @desc    Get single Store
// @route   GET /api/stores/:id
export const getStoreById = asyncHandler(
  async (req: Request, res: Response) => {
    const id = Number(req.params.id);

    const store = await prisma.store.findUnique({
      where: { id },
      // Removed the 'staff' include because it isn't linked in this schema version
    });

    if (!store) return errorResponse(res, "Store not found", 404);

    return successResponse(res, store);
  },
);
