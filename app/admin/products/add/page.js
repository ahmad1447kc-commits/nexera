"use client"
/**
 * Admin Add Product Page
 *
 * Route: /admin/products/add
 * Add new product to inventory
 */

import React from 'react';
import AdminProtectedRoute from '@/admin/components/auth/AdminProtectedRoute';
import AddProductForm from '@/admin/components/products/AddProductForm';

const AdminAddProductPage = () => {
  return (
    <AdminProtectedRoute>
      <AddProductForm />
    </AdminProtectedRoute>
  );
};

export default AdminAddProductPage;
