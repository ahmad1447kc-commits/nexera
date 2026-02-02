"use client"
/**
 * Admin Edit Product Page
 *
 * Route: /admin/products/edit/[id]
 * Edit existing product in inventory
 */

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import AdminProtectedRoute from '@/admin/components/auth/AdminProtectedRoute';
import EditProductForm from '@/admin/components/products/EditProductForm';

const AdminEditProductPage = () => {
  const params = useParams();
  const router = useRouter();
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
  

    // If product is already loaded, don't do anything
    if (product) {
      console.log('Product already in state, skipping localStorage check');
      return;
    }

    let redirectTimer = null;

    // Get product data from localStorage
    const savedProduct = localStorage.getItem('editProduct');
   

    if (savedProduct) {
      try {
        const productData = JSON.parse(savedProduct);

        setProduct(productData);
        setIsLoading(false);

        // Clear localStorage after successfully loading (product is now in state)
    
        localStorage.removeItem('editProduct');
      } catch (error) {
      
        setIsLoading(false);
        localStorage.removeItem('editProduct');
        router.push('/admin/products');
      }
    } else {


      // Only redirect if product is not in state
      if (!product) {
       
        setIsLoading(false);

        // Add a small delay before redirecting to allow for any pending operations
        redirectTimer = setTimeout(() => {
    
          router.push('/admin/products');
        }, 500);
      }
    }

    // Cleanup function
    return () => {
      if (redirectTimer) {
        console.log('Clearing redirect timer');
        clearTimeout(redirectTimer);
      }
    };
  }, [router, product]);

  return (
    <AdminProtectedRoute>
      {product ? (
        <EditProductForm product={product} />
      ) : (
        <div className="min-h-screen bg-[#F8FAFB] p-4 md:p-8 lg:p-12 font-sans flex items-center justify-center">
          <div className="text-center">
            <p className="text-gray-600">Loading product data...</p>
          </div>
        </div>
      )}
    </AdminProtectedRoute>
  );
};

export default AdminEditProductPage;
