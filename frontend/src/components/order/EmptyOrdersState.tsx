"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function EmptyOrdersState() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center justify-center py-24 bg-white rounded-2xl border border-dashed border-stone-200 text-center shadow-sm"
    >
      <div className="h-20 w-20 bg-stone-50 rounded-full flex items-center justify-center mb-6">
        <ShoppingBag className="h-10 w-10 text-stone-300" />
      </div>
      <h2 className="text-xl font-serif font-bold text-stone-900 mb-2">
        No orders yet
      </h2>
      <p className="text-stone-500 max-w-sm mb-8">
        Looks like you haven&apos;t discovered our collection yet. Start
        shopping to fill this page with exquisite pieces.
      </p>
      <Link href="/">
        <Button className="bg-stone-900 hover:bg-stone-800 text-white rounded-full px-8 h-12 shadow-lg hover:shadow-xl transition-all">
          Start Shopping
        </Button>
      </Link>
    </motion.div>
  );
}
