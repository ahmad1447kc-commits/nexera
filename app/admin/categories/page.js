"use client"
/**
 * Admin Categories Page
 *
 * Route: /admin/categories
 * Manages product categories
 */

import React from 'react';
import AdminProtectedRoute from '@/admin/components/auth/AdminProtectedRoute';
import CategoriesScreen from '@/admin/components/categories/CategoriesScreen';

const AdminCategoriesPage = () => {
  return (
    <AdminProtectedRoute>
      <CategoriesScreen />
    </AdminProtectedRoute>
  );
};

export default AdminCategoriesPage;
