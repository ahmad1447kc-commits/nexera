"use client"
import Payment from "@/components/payment/Payment";
import ProtectedRoute from "@/components/guards/ProtectedRoute";

export default function PaymentPage() {
  return (
    <ProtectedRoute>
      <Payment />
    </ProtectedRoute>
  );
}
