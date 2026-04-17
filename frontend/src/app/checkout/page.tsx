"use client";

import { useState } from "react";
import { useCartStore } from "@/store/cartStore";
import api from "@/lib/axios";
import { AxiosError } from "axios";
import { motion } from "framer-motion";

import SuccessView from "@/components/checkout/SuccessView";
import StripePaymentView from "@/components/checkout/StripePaymentView";
import ShippingForm from "@/components/checkout/ShippingForm";
import PaymentMethodSelector from "@/components/checkout/PaymentMethodSelector";
import OrderSummary from "@/components/checkout/OrderSummary";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

export default function CheckoutPage() {
  const { items, getTotalPrice, clearCart } = useCartStore();

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [paymentMethod, setPaymentMethod] = useState<"COD" | "ONLINE">(
    "ONLINE",
  );
  const [clientSecret, setClientSecret] = useState("");
  const [pendingOrderId, setPendingOrderId] = useState("");

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zip: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage("");

    try {
      const orderPayload = {
        shippingAddress: {
          name: formData.fullName,
          line1: formData.address,
          city: formData.city,
          state: formData.state,
          postalCode: formData.zip,
          country: "India",
        },
        paymentMethod: paymentMethod,
        items: items.map((item) => ({
          variantId: item.variantId,
          quantity: item.quantity,
          price: item.price,
        })),
        totalAmount: getTotalPrice(),
        customerName: formData.fullName,
        customerEmail: formData.email,
        customerPhone: formData.phone,
      };

      if (paymentMethod === "COD") {
        await api.post("/orders", orderPayload);
        setSuccess(true);
        clearCart();
      } else {
        const response = await api.post(
          "/orders/create-payment-intent",
          orderPayload,
        );
        setClientSecret(response.data.clientSecret);
        setPendingOrderId(response.data.orderId);
      }
    } catch (error) {
      console.error("Order Failed:", error);
      if (error instanceof AxiosError && error.response?.data) {
        setErrorMessage(error.response.data.message || "Validation failed.");
      } else {
        setErrorMessage("An unexpected error occurred. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  if (success) return <SuccessView />;

  if (clientSecret) {
    return (
      <StripePaymentView
        clientSecret={clientSecret}
        onSuccess={() => {
          setSuccess(true);
          clearCart();
        }}
        onBack={() => setClientSecret("")}
      />
    );
  }

  if (items.length === 0) return <div>{/* Empty Cart View */}</div>;

  return (
    <div className="min-h-screen bg-stone-50 py-12 lg:py-20">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <motion.div
            className="lg:col-span-7"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <h1 className="text-3xl lg:text-4xl font-serif font-bold text-stone-900 mb-8">
              Secure Checkout
            </h1>

            <ShippingForm
              formData={formData}
              onChange={handleChange}
              onSubmit={handleSubmit}
              errorMessage={errorMessage}
            />

            <PaymentMethodSelector
              paymentMethod={paymentMethod}
              setPaymentMethod={setPaymentMethod}
            />
          </motion.div>

          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <OrderSummary
              totalPrice={getTotalPrice()}
              loading={loading}
              paymentMethod={paymentMethod}
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
