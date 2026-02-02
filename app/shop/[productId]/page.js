"use client"
import { Suspense } from 'react';
import { useSelector } from 'react-redux';
import ProductDetail from "@/components/shop/ProductDetail";
import ProtectedRoute from "@/components/guards/ProtectedRoute";
import { selectSelectedProduct } from '@/store/slices/selectedProductSlice';

function ProductPageContent() {
  // Get product from Redux state (set when clicking from shop listing)
  const product = useSelector(selectSelectedProduct);

  // Product Not Found - shown when accessing directly or after refresh
  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8">
        <div className="text-center max-w-2xl">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Product Not Found</h1>
          <p className="text-gray-600 mb-4">The product you're looking for doesn't exist or you need to access it from the shop.</p>
          <a href="/shop" className="inline-block mt-6 px-6 py-3 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700">
            Back to Shop
          </a>
        </div>
      </div>
    );
  }

  return (
    <ProtectedRoute>
      <div>
        <ProductDetail product={product} />
      </div>
    </ProtectedRoute>
  );
}

export default function ProductPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <svg
            className="animate-spin h-10 w-10 text-cyan-600"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
          <p className="text-sm text-gray-600">Loading...</p>
        </div>
      </div>
    }>
      <ProductPageContent />
    </Suspense>
  );
}