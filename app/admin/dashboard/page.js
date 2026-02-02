"use client"
/**
 * Admin Dashboard Home Page
 *
 * Main dashboard page for admin panel
 */

import React from 'react';
import AdminProtectedRoute from '@/admin/components/auth/AdminProtectedRoute';
import Dashboard from '@/admin/components/dashboard/Dashboard';

const AdminDashboard = () => {
  return (
    <AdminProtectedRoute>
      <Dashboard />
    </AdminProtectedRoute>
  );
};

export default AdminDashboard;
