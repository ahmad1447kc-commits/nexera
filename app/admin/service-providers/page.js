"use client"

/**
 * Admin Service Providers Page
 *
 * Route: /admin/service-providers
 * Manages service providers
 */

import React from 'react';
import AdminProtectedRoute from '@/admin/components/auth/AdminProtectedRoute';
import IndependentServiceProvidersManagement from '@/admin/components/independent-service-providers/IndependentServiceProvidersManagement';

const AdminServiceProvidersPage = () => {
  return (
    <AdminProtectedRoute>
      <IndependentServiceProvidersManagement />
    </AdminProtectedRoute>
  );
};

export default AdminServiceProvidersPage;
