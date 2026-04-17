"use client";

import Link from "next/link";
import Image from "next/image";
import { useCartStore } from "@/store/cartStore";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ShoppingBag,
  ShieldCheck,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface CartItem {
  variantId: number;
  productId: number;
  name: string;
  image: string;
  price: number;
  quantity: number;
  variantName: string;
}

// Animation Variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function CartPage() {
  const { items, removeItem, addItem, decreaseItem, clearCart, getTotalPrice } =
    useCartStore();

  const handleQuantityChange = (item: CartItem, change: number) => {
    if (change === 1) {
      addItem({ ...item, quantity: 1 });
    } else {
      decreaseItem(item.variantId);
    }
  };

  // Empty State
  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-stone-50 space-y-6 relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-100/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-stone-200/30 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", duration: 0.8 }}
          className="bg-white p-8 rounded-full shadow-xl shadow-stone-200/50 relative z-10"
        >
          <ShoppingBag className="h-16 w-16 text-amber-500/80" />
        </motion.div>

        <div className="text-center space-y-2 relative z-10">
          <h1 className="text-3xl font-serif font-bold text-stone-900">
            Your cart is empty
          </h1>
          <p className="text-stone-500 max-w-md">
            Looks like you haven&apos;t discovered our latest collection yet.
          </p>
        </div>

        <Link href="/" className="relative z-10">
          <Button
            size="lg"
            className="rounded-full px-8 bg-stone-900 hover:bg-stone-800 text-white shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Start Shopping
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50 py-16 lg:py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row justify-between items-end mb-10 border-b border-stone-200 pb-6"
        >
          <div>
            <h1 className="text-4xl font-serif font-bold text-stone-900 mb-2">
              Shopping Cart
            </h1>
            <p className="text-stone-500">
              You have {items.length} items in your cart
            </p>
          </div>
          <Link href="/">
            <Button
              variant="link"
              className="text-amber-700 hover:text-amber-800 p-0 font-medium"
            >
              Continue Shopping &rarr;
            </Button>
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Left: Cart Items */}
          <div className="lg:col-span-2">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-6"
            >
              <AnimatePresence mode="popLayout">
                {items.map((item) => (
                  <motion.div
                    key={item.variantId}
                    layout
                    variants={itemVariants}
                    initial="hidden"
                    animate="visible"
                    exit={{
                      opacity: 0,
                      x: -100,
                      transition: { duration: 0.3 },
                    }}
                  >
                    <Card className="p-4 sm:p-6 flex gap-4 sm:gap-6 items-center border-none shadow-sm hover:shadow-md transition-shadow duration-300 bg-white rounded-2xl">
                      {/* Image */}
                      <div className="relative h-24 w-24 sm:h-32 sm:w-32 bg-stone-100 rounded-xl overflow-hidden flex-shrink-0 shadow-inner">
                        {item.image ? (
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover"
                          />
                        ) : (
                          <div className="flex items-center justify-center h-full text-xs text-stone-400 font-serif italic">
                            No Image
                          </div>
                        )}
                      </div>

                      {/* Details */}
                      <div className="flex-1 flex flex-col justify-between h-full min-h-[80px]">
                        <div>
                          <div className="flex justify-between items-start">
                            <h3 className="font-serif font-bold text-lg sm:text-xl text-stone-900 leading-tight">
                              {item.name}
                            </h3>
                            <p className="font-bold text-lg text-stone-900 hidden sm:block">
                              ₹{(item.price * item.quantity).toLocaleString()}
                            </p>
                          </div>
                          <p className="text-sm text-stone-500 mt-1 bg-stone-100 inline-block px-2 py-0.5 rounded-md">
                            {item.variantName}
                          </p>
                        </div>

                        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-4">
                          {/* Quantity Control */}
                          <div className="flex items-center bg-stone-100 rounded-full p-1 shadow-inner">
                            <button
                              className="w-8 h-8 rounded-full flex items-center justify-center bg-white text-stone-900 shadow-sm hover:bg-stone-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                              onClick={() => handleQuantityChange(item, -1)}
                              disabled={item.quantity <= 1}
                              aria-label="Decrease quantity"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="w-10 text-center text-sm font-semibold text-stone-900">
                              {item.quantity}
                            </span>
                            <button
                              className="w-8 h-8 rounded-full flex items-center justify-center bg-white text-stone-900 shadow-sm hover:bg-amber-50 hover:text-amber-700 transition-colors"
                              onClick={() => handleQuantityChange(item, 1)}
                              aria-label="Increase quantity"
                            >
                              <Plus size={14} />
                            </button>
                          </div>

                          {/* Mobile Price & Remove */}
                          <div className="flex items-center justify-between w-full sm:w-auto gap-6">
                            <p className="font-bold text-stone-900 sm:hidden">
                              ₹{(item.price * item.quantity).toLocaleString()}
                            </p>
                            <button
                              onClick={() => removeItem(item.variantId)}
                              className="text-stone-400 text-sm flex items-center gap-1 hover:text-red-500 transition-colors group"
                            >
                              <span className="hidden sm:inline group-hover:underline decoration-red-200">
                                Remove
                              </span>
                              <div className="p-2 bg-stone-100 rounded-full group-hover:bg-red-50 group-hover:text-red-500 transition-colors">
                                <Trash2 size={16} />
                              </div>
                            </button>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {/* Clear Cart Button */}
            {items.length > 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-6 flex justify-end"
              >
                <Button
                  variant="ghost"
                  onClick={clearCart}
                  className="text-stone-500 hover:text-stone-800 hover:bg-stone-100"
                >
                  Clear Cart
                </Button>
              </motion.div>
            )}
          </div>

          {/* Right: Summary */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="lg:col-span-1"
          >
            <div className="sticky top-24">
              <Card className="p-6 sm:p-8 bg-white border border-stone-100 shadow-xl shadow-stone-200/50 rounded-2xl overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-300 to-amber-500" />

                <h2 className="text-2xl font-serif font-bold mb-6 text-stone-900">
                  Order Summary
                </h2>

                <div className="space-y-4 text-sm mb-6">
                  <div className="flex justify-between text-stone-600">
                    <span>Subtotal</span>
                    <span className="font-medium text-stone-900">
                      ₹{getTotalPrice().toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-stone-600">
                    <span>Shipping</span>
                    <span className="text-green-600 font-medium flex items-center gap-1">
                      Free <ShieldCheck size={14} />
                    </span>
                  </div>
                  <div className="flex justify-between text-stone-600">
                    <span>Tax (Included)</span>
                    <span className="font-medium text-stone-900">₹0</span>
                  </div>
                </div>

                <div className="border-t border-stone-100 pt-4 mb-8">
                  <div className="flex justify-between items-end">
                    <span className="text-stone-500 font-medium">Total</span>
                    <span className="text-2xl font-bold text-stone-900">
                      ₹{getTotalPrice().toLocaleString()}
                    </span>
                  </div>
                </div>

                <Link href="/checkout" className="block">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-4 bg-stone-900 text-white rounded-xl font-bold text-lg shadow-lg hover:shadow-stone-900/20 hover:bg-stone-800 transition-all flex items-center justify-center gap-2 group"
                  >
                    Proceed to Checkout
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </motion.button>
                </Link>

                <div className="mt-6 flex items-center justify-center gap-2 text-xs text-stone-400">
                  <ShieldCheck className="h-4 w-4" />
                  Secure Checkout Process
                </div>
              </Card>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
