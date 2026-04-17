"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar,
  CreditCard,
  Package,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Truck,
  Clock,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Order } from "@/types/order-types";
import OrderTimeline from "@/components/order/Order-Timeline";
import InvoiceGenerator from "./InvoiceGenerator";

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const getStatusConfig = (status: string) => {
  switch (status.toUpperCase()) {
    case "DELIVERED":
      return {
        color: "bg-green-50 text-green-700 border-green-200",
        icon: CheckCircle2,
        label: "Delivered",
      };
    case "SHIPPED":
      return {
        color: "bg-blue-50 text-blue-700 border-blue-200",
        icon: Truck,
        label: "Shipped",
      };
    case "PROCESSING":
    case "PENDING":
      return {
        color: "bg-amber-50 text-amber-700 border-amber-200",
        icon: Clock,
        label: "Processing",
      };
    case "CANCELLED":
      return {
        color: "bg-red-50 text-red-700 border-red-200",
        icon: Package,
        label: "Cancelled",
      };
    default:
      return {
        color: "bg-stone-50 text-stone-700 border-stone-200",
        icon: Package,
        label: status.replace("_", " "),
      };
  }
};

export default function OrderCard({ order }: { order: Order }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const statusConfig = getStatusConfig(order.status);
  const StatusIcon = statusConfig.icon;

  return (
    <motion.div variants={cardVariants}>
      <Card className="overflow-hidden border-stone-100 shadow-sm hover:shadow-md transition-shadow duration-300 bg-white group rounded-2xl">
        <div className="p-6">
          <div className="flex flex-col md:flex-row justify-between gap-6">
            {/* Order Info */}
            <div className="space-y-4 flex-1">
              <div className="flex items-start justify-between md:justify-start gap-4">
                <div className="flex flex-col">
                  <span className="text-xs text-stone-400 uppercase tracking-wider font-medium mb-1">
                    Order Number
                  </span>
                  <span className="font-mono text-stone-900 font-bold bg-stone-100 px-2 py-1 rounded text-sm w-fit">
                    #{order.orderNumber}
                  </span>
                </div>

                <Badge
                  variant="outline"
                  className={`md:hidden px-3 py-1 rounded-full flex items-center gap-1.5 border ${statusConfig.color}`}
                >
                  <StatusIcon className="h-3.5 w-3.5" />
                  {statusConfig.label}
                </Badge>
              </div>

              <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-sm text-stone-600">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-stone-400" />
                  {new Date(order.createdAt).toLocaleDateString(undefined, {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </div>
                <div className="flex items-center gap-2">
                  <CreditCard className="h-4 w-4 text-stone-400" />
                  <span className="font-serif font-bold text-stone-900">
                    ₹{order.totalAmount.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Status & Actions (Desktop) */}
            <div className="flex flex-col md:flex-col items-center md:items-end justify-between gap-3 border-t md:border-t-0 border-stone-100 pt-4 md:pt-0">
              <Badge
                variant="outline"
                className={`hidden md:flex px-3 py-1 rounded-full items-center gap-1.5 border ${statusConfig.color}`}
              >
                <StatusIcon className="h-3.5 w-3.5" />
                {statusConfig.label}
              </Badge>

              <div className="flex gap-2 w-full md:w-auto">
                {/* INVOICE COMPONENT GOES HERE */}
                {order.status !== "CANCELLED" && (
                  <InvoiceGenerator order={order} />
                )}

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="text-amber-700 hover:text-amber-800 hover:bg-amber-50 gap-1 px-3 w-full md:w-auto justify-center"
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
        </div>

        {/* Collapsible Details */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="bg-stone-50/50 border-t border-stone-100"
            >
              <div className="p-6">
                <h4 className="text-sm font-semibold text-stone-900 mb-4 flex items-center gap-2">
                  <Package className="h-4 w-4 text-amber-500" />
                  Items in Shipment
                </h4>

                <div className="space-y-4">
                  {order.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-4 bg-white p-4 rounded-xl border border-stone-100 shadow-sm"
                    >
                      <div className="relative h-20 w-20 flex-shrink-0 bg-stone-100 rounded-lg overflow-hidden border border-stone-200">
                        {item.variant.product.imageUrls[0] ? (
                          <Image
                            src={item.variant.product.imageUrls[0]}
                            alt={item.variant.product.name}
                            fill
                            className="object-cover"
                          />
                        ) : (
                          <div className="flex items-center justify-center h-full text-stone-300">
                            <Package className="h-6 w-6" />
                          </div>
                        )}
                      </div>

                      <div className="flex-1 flex flex-col justify-center">
                        <Link
                          href={`/product/${item.variant.product.slug}`}
                          className="font-serif font-medium text-lg text-stone-900 hover:text-amber-700 transition-colors line-clamp-1"
                        >
                          {item.variant.product.name}
                        </Link>

                        <div className="flex items-center gap-3 text-sm text-stone-500 mt-1">
                          <span className="bg-stone-100 px-2 py-0.5 rounded text-xs font-medium text-stone-600">
                            {item.variant.name}
                          </span>
                          <span>Qty: {item.quantity}</span>
                        </div>

                        <p className="text-stone-900 font-bold mt-2">
                          ₹{item.price.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <OrderTimeline status={order.status} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    </motion.div>
  );
}
