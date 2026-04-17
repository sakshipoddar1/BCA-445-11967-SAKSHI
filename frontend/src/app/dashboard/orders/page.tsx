//
"use client";

import { useEffect, useState } from "react";
import api from "@/lib/axios";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Loader2,
  Package,
  Calendar,
  User,
  ShoppingBag,
  CreditCard,
  ChevronDown,
  ChevronUp,
  Clock,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

// --- Types ---
interface OrderItem {
  id: number;
  variantId: number;
  quantity: number;
  price: number;
  variant?: {
    name: string;
    product?: { name: string };
  };
}

interface Order {
  id: number;
  customerName: string;
  customerEmail: string;
  totalAmount: string;
  status: string;
  createdAt: string;
  items: OrderItem[];
}

// --- Animation Variants ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrders, setExpandedOrders] = useState<Set<number>>(new Set());

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await api.get("orders");
      setOrders(res.data.data);
    } catch (err) {
      console.error("Failed to fetch orders", err);
    } finally {
      setLoading(false);
    }
  };

  const toggleOrderDetails = (orderId: number) => {
    const newExpanded = new Set(expandedOrders);
    if (newExpanded.has(orderId)) {
      newExpanded.delete(orderId);
    } else {
      newExpanded.add(orderId);
    }
    setExpandedOrders(newExpanded);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Helper to get status styles
  const getStatusConfig = (status: string) => {
    switch (status.toUpperCase()) {
      case "COMPLETED":
      case "CONFIRMED":
        return {
          color: "bg-green-50 text-green-700 border-green-200",
          icon: CheckCircle2,
        };
      case "PENDING":
        return {
          color: "bg-amber-50 text-amber-700 border-amber-200",
          icon: Clock,
        };
      case "CANCELLED":
        return {
          color: "bg-red-50 text-red-700 border-red-200",
          icon: XCircle,
        };
      default:
        return {
          color: "bg-stone-50 text-stone-700 border-stone-200",
          icon: Package,
        };
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] gap-3 text-stone-400">
        <Loader2 className="h-10 w-10 animate-spin text-amber-500" />
        <p className="font-medium animate-pulse">Loading orders...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
      >
        <div>
          <h1 className="text-3xl font-serif font-bold text-stone-900 tracking-tight">
            Orders
          </h1>
          <p className="text-stone-500 mt-1">
            Manage and track customer purchases.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-white px-4 py-2 rounded-full border border-stone-200 shadow-sm text-sm font-medium text-stone-600 flex items-center gap-2">
            <ShoppingBag className="h-4 w-4 text-amber-500" />
            Total Orders:{" "}
            <span className="text-stone-900 font-bold">{orders.length}</span>
          </div>
        </div>
      </motion.div>

      {/* Orders List */}
      {orders.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border border-dashed border-stone-200 text-center"
        >
          <div className="h-16 w-16 bg-stone-50 rounded-full flex items-center justify-center mb-4">
            <Package className="h-8 w-8 text-stone-300" />
          </div>
          <h3 className="text-lg font-medium text-stone-900">No orders yet</h3>
          <p className="text-stone-500 max-w-sm mt-1">
            Wait for customers to checkout! Once they do, their orders will
            appear here.
          </p>
        </motion.div>
      ) : (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid gap-6"
        >
          {orders.map((order) => {
            const statusConfig = getStatusConfig(order.status);
            const StatusIcon = statusConfig.icon;
            const isExpanded = expandedOrders.has(order.id);

            return (
              <motion.div key={order.id} variants={cardVariants}>
                <Card className="overflow-hidden border-stone-100 shadow-sm hover:shadow-md transition-shadow duration-300 bg-white group">
                  {/* Card Header / Summary */}
                  <div className="p-6">
                    <div className="flex flex-col lg:flex-row justify-between gap-6">
                      {/* Left: Customer & Status */}
                      <div className="space-y-4 flex-1">
                        <div className="flex items-start justify-between sm:justify-start sm:items-center gap-4">
                          <div className="flex items-center gap-3">
                            <div className="h-10 w-10 bg-stone-100 rounded-full flex items-center justify-center text-stone-500 font-mono text-sm font-bold border border-stone-200">
                              #{order.id}
                            </div>
                            <div>
                              <h3 className="font-bold text-stone-900 text-lg">
                                {order.customerName}
                              </h3>
                              <div className="flex items-center gap-2 text-xs text-stone-500">
                                <span className="truncate max-w-[150px] sm:max-w-none">
                                  {order.customerEmail}
                                </span>
                              </div>
                            </div>
                          </div>

                          <Badge
                            variant="outline"
                            className={`px-3 py-1 rounded-full flex items-center gap-1.5 border ${statusConfig.color} ml-auto sm:ml-0`}
                          >
                            <StatusIcon className="h-3.5 w-3.5" />
                            {order.status}
                          </Badge>
                        </div>

                        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-stone-500">
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-stone-400" />
                            {formatDate(order.createdAt)}
                          </div>
                          <div className="flex items-center gap-2">
                            <Package className="h-4 w-4 text-stone-400" />
                            {order.items.reduce(
                              (acc, item) => acc + item.quantity,
                              0,
                            )}{" "}
                            Items
                          </div>
                        </div>
                      </div>

                      {/* Right: Total & Actions */}
                      <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between gap-4 border-t lg:border-t-0 border-stone-100 pt-4 lg:pt-0">
                        <div className="text-right">
                          <p className="text-xs text-stone-400 uppercase tracking-wider font-medium mb-1">
                            Total Amount
                          </p>
                          <p className="text-2xl font-serif font-bold text-stone-900">
                            ₹{Number(order.totalAmount).toLocaleString()}
                          </p>
                        </div>

                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => toggleOrderDetails(order.id)}
                          className="text-amber-700 hover:text-amber-800 hover:bg-amber-50 gap-1 pr-3 pl-3"
                        >
                          {isExpanded ? "Hide Details" : "View Details"}
                          {isExpanded ? (
                            <ChevronUp className="h-4 w-4" />
                          ) : (
                            <ChevronDown className="h-4 w-4" />
                          )}
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Expanded Details Section */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="bg-stone-50 border-t border-stone-100"
                      >
                        <div className="p-6">
                          <h4 className="text-sm font-semibold text-stone-900 mb-4 flex items-center gap-2">
                            <ShoppingBag className="h-4 w-4 text-amber-500" />
                            Order Items
                          </h4>
                          <div className="bg-white rounded-xl border border-stone-200 overflow-hidden">
                            <table className="w-full text-sm text-left">
                              <thead className="bg-stone-50 text-stone-500 font-medium">
                                <tr>
                                  <th className="px-4 py-3">
                                    Product / Variant
                                  </th>
                                  <th className="px-4 py-3 text-center">Qty</th>
                                  <th className="px-4 py-3 text-right">
                                    Price
                                  </th>
                                  <th className="px-4 py-3 text-right">
                                    Total
                                  </th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-stone-100">
                                {order.items.map((item, idx) => (
                                  <tr
                                    key={idx}
                                    className="hover:bg-stone-50/50"
                                  >
                                    <td className="px-4 py-3">
                                      <div className="font-medium text-stone-900">
                                        {/* Ideally fetch product name via include, falling back to ID if needed */}
                                        {item.variant?.product?.name ||
                                          `Product Variant #${item.variantId}`}
                                      </div>
                                      <div className="text-xs text-stone-500">
                                        Variant ID: {item.variantId}
                                      </div>
                                    </td>
                                    <td className="px-4 py-3 text-center text-stone-600">
                                      {item.quantity}
                                    </td>
                                    <td className="px-4 py-3 text-right text-stone-600">
                                      ₹{Number(item.price).toLocaleString()}
                                    </td>
                                    <td className="px-4 py-3 text-right font-medium text-stone-900">
                                      ₹
                                      {(
                                        Number(item.price) * item.quantity
                                      ).toLocaleString()}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>

                          <div className="mt-4 flex justify-end">
                            <div className="text-xs text-stone-400 flex items-center gap-1">
                              <CreditCard className="h-3 w-3" />
                              Payment secured via COD/Stripe
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      )}
    </div>
  );
}
