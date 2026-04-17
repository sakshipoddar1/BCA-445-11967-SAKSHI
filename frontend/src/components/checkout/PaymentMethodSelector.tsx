"use client";

import { CreditCard, Banknote } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface PaymentMethodSelectorProps {
  paymentMethod: "COD" | "ONLINE";
  setPaymentMethod: (method: "COD" | "ONLINE") => void;
}

export default function PaymentMethodSelector({
  paymentMethod,
  setPaymentMethod,
}: PaymentMethodSelectorProps) {
  return (
    <Card className="border-none shadow-xl shadow-stone-200/40 bg-white rounded-3xl overflow-hidden">
      <CardHeader className="bg-stone-50/50 border-b border-stone-100 pb-6 pt-8 px-8">
        <CardTitle className="font-serif text-xl">Payment Method</CardTitle>
      </CardHeader>
      <CardContent className="p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div
            onClick={() => setPaymentMethod("ONLINE")}
            className={`cursor-pointer border-2 rounded-2xl p-5 flex flex-col items-center gap-3 transition-all ${
              paymentMethod === "ONLINE"
                ? "border-amber-500 bg-amber-50/50"
                : "border-stone-100 hover:border-stone-200"
            }`}
          >
            <CreditCard
              className={`h-8 w-8 ${paymentMethod === "ONLINE" ? "text-amber-500" : "text-stone-400"}`}
            />
            <div className="text-center">
              <p className="font-semibold text-stone-900">Pay Online</p>
              <p className="text-xs text-stone-500 mt-1">
                UPI, Credit/Debit Cards, NetBanking
              </p>
            </div>
          </div>

          <div
            onClick={() => setPaymentMethod("COD")}
            className={`cursor-pointer border-2 rounded-2xl p-5 flex flex-col items-center gap-3 transition-all ${
              paymentMethod === "COD"
                ? "border-amber-500 bg-amber-50/50"
                : "border-stone-100 hover:border-stone-200"
            }`}
          >
            <Banknote
              className={`h-8 w-8 ${paymentMethod === "COD" ? "text-amber-500" : "text-stone-400"}`}
            />
            <div className="text-center">
              <p className="font-semibold text-stone-900">Cash on Delivery</p>
              <p className="text-xs text-stone-500 mt-1">
                Pay at your doorstep
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
