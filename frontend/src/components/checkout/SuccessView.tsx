"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function SuccessView() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-stone-50 px-4 relative overflow-hidden">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white p-10 lg:p-12 rounded-3xl shadow-2xl text-center relative z-10 max-w-md w-full"
      >
        <div className="mx-auto h-24 w-24 bg-green-50 rounded-full flex items-center justify-center mb-6">
          <CheckCircle2 className="h-12 w-12 text-green-600" />
        </div>
        <h1 className="text-3xl font-serif font-bold text-stone-900 mb-3">
          Order Confirmed!
        </h1>
        <p className="text-stone-500 mb-8">
          Thank you for shopping with Jewels. Your order has been placed successfully.
        </p>
        <div className="flex flex-col gap-3">
          <Link href="/my-orders">
            <Button size="lg" className="w-full rounded-xl bg-stone-900 text-white h-12">
              View My Order
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
