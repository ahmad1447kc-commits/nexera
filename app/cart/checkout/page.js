"use client"
import Checkout from "@/components/checkout/Checkout";
import ProtectedRoute from "@/components/guards/ProtectedRoute";

export default function CheckoutPage() {
  return (
    <ProtectedRoute>
      <Checkout />
    </ProtectedRoute>
  );
}
