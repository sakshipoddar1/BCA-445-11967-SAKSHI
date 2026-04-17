import { Request, Response, NextFunction } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// @desc    Get Admin Dashboard Stats
// @route   GET /api/dashboard/stats
// @access  Private/Admin
export const getDashboardStats = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    // 1. Total Revenue (Sum of 'totalAmount' for non-cancelled orders)
    const revenueAgg = await prisma.order.aggregate({
      _sum: { totalAmount: true },
      where: { status: { not: "CANCELLED" } },
    });
    const totalRevenue = revenueAgg._sum.totalAmount || 0;

    // 2. Total Orders
    const totalOrders = await prisma.order.count();

    // 3. Low Stock Alert (Variants with < 3 items physically available)
    // This is a complex query, simplified here:
    // We find variants, then check how many 'AVAILABLE' items they have.
    // Ideally, you keep a 'stockCount' field on Variant for performance,
    // but here is the raw calculation:
    const variants = await prisma.productVariant.findMany({
      include: {
        _count: {
          select: { items: { where: { status: "AVAILABLE" } } },
        },
        product: { select: { name: true } },
      },
    });

    const lowStockItems = variants
      .map((v) => ({
        id: v.id,
        name: `${v.product.name} - ${v.name}`,
        stock: v._count.items,
      }))
      .filter((v) => v.stock < 3); // Alert if less than 3 left

    // 4. Recent Orders (Last 5)
    const recentOrders = await prisma.order.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: {
        user: { select: { fullName: true } },
      },
    });

    res.json({
      success: true,
      data: {
        totalRevenue,
        totalOrders,
        lowStockCount: lowStockItems.length,
        lowStockItems, // List of items needed to be restocked
        recentOrders,
      },
    });
  } catch (error) {
    next(error);
  }
};
