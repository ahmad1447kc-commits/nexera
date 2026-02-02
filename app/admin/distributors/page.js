"use client"

/**
 * Admin Sales Agents Page
 *
 * Route: /admin/sales-agents
 * Manages sales agents
 */

import React from 'react';
import AdminProtectedRoute from '@/admin/components/auth/AdminProtectedRoute';
import SalesAgentsManagement from '@/admin/components/sales-agents/SalesAgentsManagement';

const AdminSalesAgentsPage = () => {
  return (
    <AdminProtectedRoute>
      <SalesAgentsManagement />
    </AdminProtectedRoute>
  );
};

export default AdminSalesAgentsPage;
