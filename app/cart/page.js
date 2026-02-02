"use client"
import ShoppingCart from "@/components/cart/ShoppingCart";
import ProtectedRoute from "@/components/guards/ProtectedRoute";

export default function CartPage() {
  return (
    <ProtectedRoute>
      <ShoppingCart />
    </ProtectedRoute>
  );
}
