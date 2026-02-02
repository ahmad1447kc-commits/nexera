"use client"
/**
 * Admin Products Page
 *
 * Route: /admin/products
 * Manages products inventory
 */

import React from 'react';
import AdminProtectedRoute from '@/admin/components/auth/AdminProtectedRoute';
import ProductsManagement from '@/admin/components/products/ProductsManagement';

const AdminProductsPage = () => {
  return (
    <AdminProtectedRoute>
      <ProductsManagement />
    </AdminProtectedRoute>
  );
};

export default AdminProductsPage;
