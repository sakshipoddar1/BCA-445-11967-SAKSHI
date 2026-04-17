"use client";

import { useEffect, useState } from "react";
import api from "@/lib/axios";
import { useAuthStore } from "@/store/authStore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  IndianRupee,
  ShoppingCart,
  AlertTriangle,
  TrendingUp,
  User,
  Package,
  ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface DashboardStats {
  totalRevenue: number;
  totalOrders: number;
  lowStockCount: number;
  recentOrders: Array<{
    id: number;
    orderNumber: string;
    totalAmount: number;
    user: { fullName: string } | null;
  }>;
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
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function DashboardPage() {
  const { user } = useAuthStore();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get("dashboard/stats");
        setStats(res.data.data);
      } catch (err) {
        console.error("Failed to fetch stats", err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  // Helper for skeleton loading state
  if (loading) {
    return (
      <div className="space-y-8 animate-pulse">
        <div className="h-20 bg-stone-200 rounded-xl w-1/3" />
        <div className="grid gap-6 md:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-40 bg-stone-200 rounded-2xl" />
          ))}
        </div>
        <div className="h-96 bg-stone-200 rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row md:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-4xl font-serif font-bold text-stone-900 tracking-tight">
            Dashboard
          </h1>
          <p className="text-stone-500 mt-2 text-lg">
            Welcome back,{" "}
            <span className="text-amber-700 font-medium">{user?.fullName}</span>
            . Here's your daily overview.
          </p>
        </div>
        <div className="hidden md:block">
          <div className="text-right">
            <p className="text-xs font-semibold uppercase tracking-widest text-stone-400">
              Current Date
            </p>
            <p className="text-stone-700 font-medium font-serif">
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        {/* Total Revenue */}
        <motion.div variants={itemVariants}>
          <Card className="border-none shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 bg-white rounded-2xl overflow-hidden relative">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <IndianRupee className="h-24 w-24 text-stone-900" />
            </div>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-stone-500 uppercase tracking-wider flex items-center gap-2">
                <div className="p-1.5 bg-green-100 rounded-md text-green-700">
                  <TrendingUp className="h-4 w-4" />
                </div>
                Total Revenue
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xl font-serif font-bold text-stone-900 mt-2">
                ₹{(stats?.totalRevenue || 0).toLocaleString()}
              </div>
              <p className="text-xs text-stone-400 mt-2">Lifetime earnings</p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Total Orders */}
        <motion.div variants={itemVariants}>
          <Card className="border-none shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 bg-white rounded-2xl">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-stone-500 uppercase tracking-wider flex items-center gap-2">
                <div className="p-1.5 bg-blue-100 rounded-md text-blue-700">
                  <ShoppingCart className="h-4 w-4" />
                </div>
                Total Orders
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-xl font-serif font-bold text-stone-900 mt-2">
                {stats?.totalOrders || 0}
              </div>
              <p className="text-xs text-stone-400 mt-2">
                Processed successfully
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Low Stock Alert */}
        <motion.div variants={itemVariants}>
          <Card
            className={`border-none shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-300 rounded-2xl ${(stats?.lowStockCount || 0) > 0 ? "bg-red-50/50" : "bg-white"}`}
          >
            <CardHeader className="pb-2">
              <CardTitle
                className={`text-sm font-medium uppercase tracking-wider flex items-center gap-2 ${(stats?.lowStockCount || 0) > 0 ? "text-red-700" : "text-stone-500"}`}
              >
                <div
                  className={`p-1.5 rounded-md ${(stats?.lowStockCount || 0) > 0 ? "bg-red-100 text-red-600" : "bg-stone-100 text-stone-500"}`}
                >
                  <AlertTriangle className="h-4 w-4" />
                </div>
                Low Stock Alert
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div
                className={`text-xl font-serif font-bold mt-2 ${(stats?.lowStockCount || 0) > 0 ? "text-red-700" : "text-stone-900"}`}
              >
                {stats?.lowStockCount || 0}
              </div>
              <p
                className={`text-xs mt-2 ${(stats?.lowStockCount || 0) > 0 ? "text-red-600 font-medium" : "text-stone-400"}`}
              >
                Items need restocking
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      {/* Recent Activity Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="grid gap-4 md:grid-cols-1"
      >
        <Card className="border-stone-100 shadow-sm rounded-2xl overflow-hidden bg-white">
          <CardHeader className="bg-stone-50/50 border-b border-stone-100 pb-4 flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-xl font-serif font-bold text-stone-900">
                Recent Orders
              </CardTitle>
              <p className="text-sm text-stone-500 mt-1">
                Latest customer transactions
              </p>
            </div>
            <Link href="/dashboard/orders">
              <Button
                variant="ghost"
                className="text-amber-700 hover:text-amber-800 hover:bg-amber-50 text-sm"
              >
                View All <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="p-0">
            {!stats?.recentOrders || stats.recentOrders.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-stone-400">
                <Package className="h-12 w-12 mb-4 opacity-20" />
                <p>No recent activity recorded.</p>
              </div>
            ) : (
              <div className="divide-y divide-stone-100">
                {stats.recentOrders.map((order, index) => (
                  <motion.div
                    key={order.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * index }}
                    className="flex items-center justify-between p-6 hover:bg-stone-50/50 transition-colors group"
                  >
                    <div className="flex items-center gap-4">
                      {/* Avatar Placeholder */}
                      <div className="h-10 w-10 bg-linear-to-br from-stone-100 to-stone-200 rounded-full flex items-center justify-center text-stone-500 border border-stone-200 shadow-sm group-hover:scale-105 transition-transform">
                        <User className="h-5 w-5" />
                      </div>

                      <div>
                        <p className="font-medium text-stone-900 text-sm">
                          {order.user?.fullName || "Guest Customer"}
                        </p>
                        <p className="text-xs text-stone-500 flex items-center gap-1.5 mt-0.5">
                          <span className="bg-stone-100 px-1.5 py-0.5 rounded text-[10px] font-mono text-stone-600 border border-stone-200">
                            {order.orderNumber}
                          </span>
                        </p>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="font-bold text-stone-900 text-base font-serif">
                        ₹{order.totalAmount.toLocaleString()}
                      </div>
                      <span className="text-[10px] font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded-full inline-block mt-1">
                        Completed
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
