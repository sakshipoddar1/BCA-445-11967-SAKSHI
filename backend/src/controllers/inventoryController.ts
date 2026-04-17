import { Request, Response, NextFunction } from "express";
import { PrismaClient, Prisma, ItemStatus } from "@prisma/client";
import { v4 as uuidv4 } from "uuid";

const prisma = new PrismaClient();

// @desc    Add Physical Items to Inventory (Stock In)
// @route   POST /api/inventory/add
// @access  Private (Admin/Manager)
export const addInventory = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { variantId, storeId, quantity, barcodes, costPrice, supplier } = req.body;

    // 1. Verify Variant Exists
    const variant = await prisma.productVariant.findUnique({
      where: { id: variantId },
    });

    if (!variant) {
      res.status(404).json({ error: "Product Variant not found" });
      return;
    }

    // 2. Prepare Data
    const itemsData = [];
    const count = quantity || 1;

    for (let i = 0; i < count; i++) {
      itemsData.push({
        variantId,
        storeId: storeId || null, // Valid now that schema is updated
        barcode:
          barcodes && barcodes[i]
            ? barcodes[i]
            : `SKU-${variant.sku}-${uuidv4().slice(0, 8)}`,
        status: ItemStatus.AVAILABLE,
        // Remove costPrice/supplier if you haven't added them to the Item model yet
        // If you did add them to schema, uncomment lines below:
        // costPrice: costPrice || 0,
        // supplier: supplier || null,
      });
    }

    // 3. Bulk Create
    const result = await prisma.item.createMany({
      data: itemsData,
      skipDuplicates: true,
    });

    res.status(201).json({
      success: true,
      message: `Successfully added ${result.count} items to inventory`,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update Stock Count Manually (Legacy/Simple)
export const updateStock = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const { stock } = req.body;

    const updatedVariant = await prisma.productVariant.update({
      where: { id: Number(id) },
      data: { stock: Number(stock) },
    });

    res.status(200).json({
      success: true,
      message: "Stock updated successfully",
      data: updatedVariant,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Check Stock Levels (Summary)
// @route   GET /api/inventory/stock/:variantId
// @access  Public (or Staff)
export const getStockLevel = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { variantId } = req.params;

    // Fix: Access Enum via Prisma Namespace to satisfy TypeScript
    const stock = await prisma.item.groupBy({
      by: ["storeId", "status"] as Prisma.ItemScalarFieldEnum[],
      where: {
        variantId: Number(variantId),
        status: ItemStatus.AVAILABLE,
      },
      _count: {
        id: true,
      },
    });

    // Calculate Total
    const totalAvailable = stock.reduce((acc, curr) => {
      const count = curr._count?.id ?? 0;
      return acc + count;
    }, 0);

    res.json({
      success: true,
      data: {
        variantId: Number(variantId),
        totalAvailable,
        breakdown: stock,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Transfer Stock (Warehouse -> Store)
// @route   POST /api/inventory/transfer
// @access  Private (Manager/Admin)
export const transferStock = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { itemIds, targetStoreId } = req.body;

    // Validate Target Store
    // Fix: Directly accessing prisma.store (Schema update required)
    const store = await prisma.store.findUnique({
      where: { id: targetStoreId },
    });

    if (!store) {
      res.status(404).json({ error: "Target store not found" });
      return;
    }

    // Update Items
    const result = await prisma.item.updateMany({
      where: {
        id: { in: itemIds },
        status: ItemStatus.AVAILABLE,
      },
      data: {
        storeId: targetStoreId, // Valid field now
        status: ItemStatus.TRANSFERRING, // Optional: Mark as transit
      },
    });

    res.json({
      success: true,
      message: `${result.count} items transferred to store ${store.name}`,
    });
  } catch (error) {
    next(error);
  }
};
