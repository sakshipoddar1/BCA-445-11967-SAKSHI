"use client";

import { useState } from "react";
import { Loader2, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  PaymentElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import api from "@/lib/axios";

// Make sure your env variable is correctly named here
const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!,
);

const StripePaymentForm = ({ onSuccess }: { onSuccess: () => void }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentError, setPaymentError] = useState("");

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setIsProcessing(true);
    setPaymentError("");

    // Destructure paymentIntent from the Stripe response
    const { error, paymentIntent } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/my-orders`,
      },
      redirect: "if_required", // Important: Prevents auto-redirect so we can verify via our backend
    });

    if (error) {
      setPaymentError(error.message || "An unexpected error occurred.");
      setIsProcessing(false);
    } else if (paymentIntent && paymentIntent.status === "succeeded") {
      try {
        // Explicitly tell your backend the payment succeeded
        await api.post("/orders/verify-payment", {
          paymentIntentId: paymentIntent.id,
        });

        // Backend updated successfully, trigger the SuccessView!
        onSuccess();
      } catch (err) {
        setPaymentError(
          "Payment succeeded, but we couldn't verify it with our servers. Please check your orders or contact support.",
        );
        setIsProcessing(false);
      }
    }
  };

  return (
    <form onSubmit={handlePaymentSubmit} className="space-y-6">
      <PaymentElement />
      {paymentError && (
        <div className="text-red-500 text-sm p-3 bg-red-50 rounded-xl">
          {paymentError}
        </div>
      )}
      <Button
        type="submit"
        disabled={isProcessing || !stripe || !elements}
        className="w-full h-14 mt-6 text-lg font-medium bg-amber-500 hover:bg-amber-600 text-white rounded-xl"
      >
        {isProcessing ? (
          <Loader2 className="h-5 w-5 animate-spin mx-auto" />
        ) : (
          "Pay Now"
        )}
      </Button>
    </form>
  );
};

export default function StripePaymentView({
  clientSecret,
  onSuccess,
  onBack,
}: {
  clientSecret: string;
  onSuccess: () => void;
  onBack: () => void;
}) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-stone-50 px-4 py-12">
      <div className="max-w-md w-full bg-white p-8 rounded-3xl shadow-xl border border-stone-100">
        <h2 className="text-2xl font-serif font-bold text-stone-900 mb-6">
          Complete Payment
        </h2>
        <Elements
          stripe={stripePromise}
          options={{ clientSecret, appearance: { theme: "stripe" } }}
        >
          <StripePaymentForm onSuccess={onSuccess} />
        </Elements>
        <Button variant="ghost" className="mt-4 w-full" onClick={onBack}>
          <ArrowLeft className="h-4 w-4 mr-2" /> Back to Shipping
        </Button>
      </div>
    </div>
  );
}
