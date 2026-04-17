import { Request, Response, NextFunction } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Helper to create slugs
const createSlug = (name: string) => {
  return name
    .toLowerCase()
    .trim()
    .replace(/ /g, "-")
    .replace(/[^\w-]+/g, "");
};

// @desc    Get all products
// @route   GET /api/products
// @access  Public
export const getProducts = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const {
      search,
      category,
      collection,
      material,
      gemstone,
      isBestSeller,
      isNewArrival,
      page = 1,
      limit = 10,
    } = req.query;

    const pageNum = Number(page);
    const limitNum = Number(limit);
    const skip = (pageNum - 1) * limitNum;

    // Build the dynamic WHERE clause
    const where: any = {};

    if (search) {
      where.OR = [
        { name: { contains: String(search), mode: "insensitive" } },
        { description: { contains: String(search), mode: "insensitive" } },
      ];
    }

    if (category) {
      where.category = { slug: { contains: String(category).toLowerCase() } };
    }

    if (collection) {
      where.collections = {
        some: { slug: String(collection) },
      };
    }

    if (material) where.material = String(material);
    if (gemstone) where.gemstone = String(gemstone);

    if (isBestSeller === "true") where.isBestSeller = true;
    if (isNewArrival === "true") where.isNewArrival = true;

    const products = await prisma.product.findMany({
      where,
      include: {
        category: true,
        collections: true,
        variants: true,
      },
      skip,
      take: limitNum,
      orderBy: { createdAt: "desc" },
    });

    const total = await prisma.product.count({ where });

    return res.status(200).json({
      success: true,
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum),
      data: products,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get Product By ID
// @route   GET /api/products/:id
// @access  Public
export const getProductById = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    const product = await prisma.product.findUnique({
      where: { id: Number(id) },
      include: {
        category: true,
        collections: true,
        variants: true,
      },
    });

    if (!product) {
      res.status(404).json({ success: false, error: "Product not found" });
      return;
    }

    res.json({ success: true, data: product });
  } catch (error) {
    next(error);
  }
};

// @desc    Get Single Product by Slug
// @route   GET /api/products/slug/:slug
// @access  Public
export const getProductBySlug = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const slugParam = req.params.slug as string;

    const product = await prisma.product.findUnique({
      where: { slug: slugParam },
      include: {
        category: true,
        collections: true,
        variants: true,
      },
    });

    if (!product) {
      res.status(404).json({ success: false, error: "Product not found" });
      return;
    }

    res.json({ success: true, data: product });
  } catch (error) {
    next(error);
  }
};

// @desc    Create Product
// @route   POST /api/products
// @access  Private (Admin)
export const createProduct = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const {
      name,
      slug,
      description,
      basePrice,
      categoryId,
      imageUrls,
      variants,
      collectionIds,
      material,
      gemstone,
      isBestSeller,
      isNewArrival,
    } = req.body;

    const finalSlug = slug || `${createSlug(name)}-${Date.now()}`;

    // OPTIMIZED: Using Nested Writes instead of manual $transaction
    const product = await prisma.product.create({
      data: {
        name,
        slug: finalSlug,
        description,
        basePrice: Number(basePrice),
        categoryId: Number(categoryId),
        imageUrls: imageUrls || [],
        material: material || null,
        gemstone: gemstone || null,
        isBestSeller: Boolean(isBestSeller),
        isNewArrival: isNewArrival !== undefined ? Boolean(isNewArrival) : true,

        // 1. Connect Collections safely
        collections:
          collectionIds && collectionIds.length > 0
            ? {
                connect: collectionIds.map((id: number) => ({
                  id: Number(id),
                })),
              }
            : undefined,

        // 2. Create Variants inline
        variants:
          variants && variants.length > 0
            ? {
                create: variants.map((v: any) => ({
                  name: v.name,
                  sku: v.sku,
                  price: Number(v.price),
                  weightGrams: Number(v.weightGrams),
                  stock: Number(v.stock || 0),
                })),
              }
            : undefined,
      },
      // 3. Immediately include the relations so the frontend gets the full object back
      include: {
        category: true,
        collections: true,
        variants: true,
      },
    });

    res.status(201).json({ success: true, data: product });
    // Inside createProduct and updateProduct
    // ...
  } catch (error: any) {
    // Catch Prisma's Unique Constraint Violation
    if (error.code === "P2002") {
      const targetField = error.meta?.target?.[0] || "SKU";
      return res.status(400).json({
        success: false,
        error: `A product or variant with this ${targetField} already exists. Please use a unique value.`,
      });
    }

    // Pass any other errors to your standard error handler
    next(error);
  }
};

// @desc    Update Product
// @route   PUT /api/products/:id
// @access  Private (Admin)
export const updateProduct = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { id } = req.params;
    const {
      name,
      description,
      basePrice,
      categoryId,
      imageUrls,
      collectionIds,
      material,
      gemstone,
      isBestSeller,
      isNewArrival,
    } = req.body;

    const data: any = {
      name,
      description,
      basePrice: basePrice ? Number(basePrice) : undefined,
      categoryId: categoryId ? Number(categoryId) : undefined,
      imageUrls,
      material,
      gemstone,
    };

    if (isBestSeller !== undefined) data.isBestSeller = Boolean(isBestSeller);
    if (isNewArrival !== undefined) data.isNewArrival = Boolean(isNewArrival);

    // Completely replace the current collections with the new selection
    if (collectionIds !== undefined) {
      data.collections = {
        set: collectionIds.map((cId: number) => ({ id: Number(cId) })),
      };
    }

    const updated = await prisma.product.update({
      where: { id: Number(id) },
      data,
      include: {
        category: true,
        collections: true, // Ensured this is returned
        variants: true,
      },
    });

    res.json({ success: true, data: updated });
    // Inside createProduct and updateProduct
    // ...
  } catch (error: any) {
    // Catch Prisma's Unique Constraint Violation
    if (error.code === "P2002") {
      const targetField = error.meta?.target?.[0] || "SKU";
      return res.status(400).json({
        success: false,
        error: `A product or variant with this ${targetField} already exists. Please use a unique value.`,
      });
    }

    // Pass any other errors to your standard error handler
    next(error);
  }
};

// @desc    Delete Product
// @route   DELETE /api/products/:id
// @access  Private (Admin)
export const deleteProduct = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    await prisma.product.delete({ where: { id: Number(req.params.id) } });
    res.json({ success: true, message: "Product deleted" });
  } catch (error) {
    next(error);
  }
};
