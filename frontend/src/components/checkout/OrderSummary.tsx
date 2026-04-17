"use client";

import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface OrderSummaryProps {
  totalPrice: number;
  loading: boolean;
  paymentMethod: "COD" | "ONLINE";
}

export default function OrderSummary({
  totalPrice,
  loading,
  paymentMethod,
}: OrderSummaryProps) {
  return (
    <div className="sticky top-24">
      <Card className="border-none shadow-xl bg-white rounded-3xl overflow-hidden ring-1 ring-stone-100">
        <CardContent className="p-6">
          {/* Add your Items List UI loop here if you want it visible */}

          <div className="bg-stone-50 p-4 rounded-xl flex justify-between items-center mt-6">
            <span className="font-serif font-bold text-lg">Total</span>
            <span className="font-bold text-xl">
              ₹{totalPrice.toLocaleString()}
            </span>
          </div>

          <Button
            type="submit"
            form="checkout-form"
            className="w-full h-14 mt-6 text-lg font-medium bg-amber-500 hover:bg-amber-600 text-white rounded-xl"
            disabled={loading}
          >
            {loading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : paymentMethod === "ONLINE" ? (
              "Proceed to Pay"
            ) : (
              "Place Order (COD)"
            )}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
