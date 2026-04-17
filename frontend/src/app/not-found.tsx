"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowLeft, Home, Search, Gem } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-stone-50 relative overflow-hidden text-center px-4">
      {/* Abstract Background Decoration */}
      <div className="absolute inset-0 w-full h-full pointer-events-none">
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-amber-100/40 rounded-full blur-3xl mix-blend-multiply -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-stone-200/40 rounded-full blur-3xl mix-blend-multiply translate-x-1/2 translate-y-1/2" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 max-w-lg mx-auto"
      >
        {/* Icon Visual */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="mx-auto w-24 h-24 bg-white rounded-3xl shadow-xl shadow-stone-200/50 flex items-center justify-center mb-8 border border-stone-100 rotate-3"
        >
          <Gem className="h-10 w-10 text-amber-500" />
        </motion.div>

        {/* 404 Text */}
        <h1 className="text-8xl lg:text-9xl font-serif font-bold text-stone-900 tracking-tighter opacity-10 select-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 scale-150">
          404
        </h1>

        <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mb-4">
          Page not found
        </h2>

        <p className="text-stone-500 text-lg mb-10 leading-relaxed">
          The page you are looking for might have been removed, had its name
          changed, or is temporarily unavailable.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/">
            <Button
              size="lg"
              className="w-full sm:w-auto h-12 px-8 rounded-xl bg-stone-900 hover:bg-stone-800 text-white shadow-lg hover:shadow-stone-900/20 transition-all gap-2"
            >
              <Home className="h-4 w-4" /> Return Home
            </Button>
          </Link>

          <Link href="/dashboard/products">
            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto h-12 px-8 rounded-xl border-stone-200 text-stone-600 hover:text-stone-900 hover:bg-white gap-2"
            >
              <Search className="h-4 w-4" /> Browse Products
            </Button>
          </Link>
        </div>
      </motion.div>

      {/* Footer Helper */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="absolute bottom-8 text-stone-400 text-sm"
      >
        Need assistance?{" "}
        <Link
          href="#"
          className="underline hover:text-amber-600 transition-colors"
        >
          Contact Support
        </Link>
      </motion.div>
    </div>
  );
}
