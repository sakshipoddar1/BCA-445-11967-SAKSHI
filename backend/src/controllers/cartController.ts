import { Request, Response, NextFunction } from "express";
import { PrismaClient } from "@prisma/client";
import { AuthRequest } from "../middleware/authMiddleware.js"; // Import the interface we made earlier

const prisma = new PrismaClient();

// ==========================
// CART CONTROLLERS
// ==========================

// @desc    Get User Cart
// @route   GET /api/cart
// @access  Private
export const getCart = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) => {
  try {
    const userId = req.user!.id;

    const cart = await prisma.cart.findUnique({
      where: { userId },
      include: {
        items: {
          include: {
            variant: {
              include: { product: true }, // Include product details (name, image)
            },
          },
          orderBy: { id: "asc" },
        },
      },
    });

    // Calculate totals on the fly
    const cartItems = cart?.items || [];
    const subtotal = cartItems.reduce(
      (acc, item) => acc + item.quantity * item.variant.price,
      0,
    );

    res.json({
      success: true,
      data: {
        items: cartItems,
        subtotal,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add Item to Cart
// @route   POST /api/cart/add
// @access  Private
export const addToCart = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) => {
  try {
    const userId = req.user!.id;
    const { variantId, quantity } = req.body;

    // 1. Ensure User has a Cart
    let cart = await prisma.cart.findUnique({ where: { userId } });
    if (!cart) {
      cart = await prisma.cart.create({ data: { userId } });
    }

    // 2. Check if Item exists in Cart
    const existingItem = await prisma.cartItem.findUnique({
      where: {
        cartId_variantId: {
          cartId: cart.id,
          variantId,
        },
      },
    });

    if (existingItem) {
      // Update quantity
      await prisma.cartItem.update({
        where: { id: existingItem.id },
        data: { quantity: existingItem.quantity + (quantity || 1) },
      });
    } else {
      // Create new item
      await prisma.cartItem.create({
        data: {
          cartId: cart.id,
          variantId,
          quantity: quantity || 1,
        },
      });
    }

    res.json({ success: true, message: "Item added to cart" });
  } catch (error) {
    next(error);
  }
};

// @desc    Remove Item from Cart
// @route   DELETE /api/cart/:itemId
// @access  Private
export const removeFromCart = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { itemId } = req.params;

    // Ensure user owns this cart item (Security Check)
    const cartItem = await prisma.cartItem.findUnique({
      where: { id: Number(itemId) },
      include: { cart: true },
    });

    if (!cartItem || cartItem.cart.userId !== req.user!.id) {
      res.status(404).json({ error: "Item not found" });
      return;
    }

    await prisma.cartItem.delete({
      where: { id: Number(itemId) },
    });

    res.json({ success: true, message: "Item removed" });
  } catch (error) {
    next(error);
  }
};

// ==========================
// WISHLIST CONTROLLERS
// ==========================

// @desc    Get User Wishlist
// @route   GET /api/wishlist
// @access  Private
export const getWishlist = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) => {
  try {
    const userId = req.user!.id;

    const wishlist = await prisma.wishlist.findUnique({
      where: { userId },
      include: {
        items: {
          include: { product: true },
        },
      },
    });

    res.json({ success: true, data: wishlist?.items || [] });
  } catch (error) {
    next(error);
  }
};

// @desc    Toggle Wishlist (Add/Remove)
// @route   POST /api/wishlist/toggle
// @access  Private
export const toggleWishlist = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) => {
  try {
    const userId = req.user!.id;
    const { productId } = req.body;

    // 1. Ensure Wishlist exists
    let wishlist = await prisma.wishlist.findUnique({ where: { userId } });
    if (!wishlist) {
      wishlist = await prisma.wishlist.create({ data: { userId } });
    }

    // 2. Check if product is already in wishlist
    const existingItem = await prisma.wishlistItem.findUnique({
      where: {
        wishlistId_productId: {
          wishlistId: wishlist.id,
          productId,
        },
      },
    });

    if (existingItem) {
      // Remove it
      await prisma.wishlistItem.delete({ where: { id: existingItem.id } });
      res.json({
        success: true,
        message: "Removed from wishlist",
        action: "removed",
      });
    } else {
      // Add it
      await prisma.wishlistItem.create({
        data: {
          wishlistId: wishlist.id,
          productId,
        },
      });
      res.json({
        success: true,
        message: "Added to wishlist",
        action: "added",
      });
    }
  } catch (error) {
    next(error);
  }
};
