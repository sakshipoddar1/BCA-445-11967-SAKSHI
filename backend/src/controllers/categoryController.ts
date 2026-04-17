import { Request, Response, NextFunction } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Helper to create URL-friendly slugs
const createSlug = (name: string) => {
  return name
    .toLowerCase()
    .replace(/ /g, "-")
    .replace(/[^\w-]+/g, "");
};

// ==========================
// CATEGORY CONTROLLERS
// ==========================

// @desc    Get All Categories
// @route   GET /api/categories
// @access  Public
export const getCategories = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const categories = await prisma.category.findMany({
      include: { _count: { select: { products: true } } }, // Return count of products in each
    });
    res.json({ success: true, data: categories });
  } catch (error) {
    next(error);
  }
};

// @desc    Create Category
// @route   POST /api/categories
// @access  Admin
export const createCategory = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { name, slug, imageUrl } = req.body;

    // Generate slug if not provided
    const finalSlug = slug || createSlug(name);

    const category = await prisma.category.create({
      data: {
        name,
        slug: finalSlug,
        imageUrl,
      },
    });

    res.status(201).json({ success: true, data: category });
  } catch (error) {
    next(error);
  }
};

export const deleteCategory = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;

    // Check if products exist in this category first
    const productCount = await prisma.product.count({
      where: { categoryId: Number(id) },
    });

    if (productCount > 0) {
      res.status(400).json({
        error: `Cannot delete. This category contains ${productCount} products.`,
      });
      return;
    }

    await prisma.category.delete({
      where: { id: Number(id) },
    });

    res.status(200).json({ success: true, message: "Category deleted" });
  } catch (error) {
    next(error);
  }
};

// ==========================
// COLLECTION CONTROLLERS
// ==========================

// @desc    Get All Collections
// @route   GET /api/collections
// @access  Public
export const getCollections = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const collections = await prisma.collection.findMany({
      include: { _count: { select: { products: true } } },
    });
    res.json({ success: true, data: collections });
  } catch (error) {
    next(error);
  }
};

// @desc    Create Collection
// @route   POST /api/collections
// @access  Admin
// @desc    Create Collection
// @route   POST /api/collections
// @access  Admin
export const createCollection = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { name, slug } = req.body;
    const finalSlug = slug || createSlug(name);

    const collection = await prisma.collection.create({
      data: {
        name,
        slug: finalSlug,
      },
    });

    res.status(201).json({ success: true, data: collection });
  } catch (error) {
    next(error);
  }
};
