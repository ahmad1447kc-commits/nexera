"use client"

/**
 * Admin Queries Page
 *
 * Route: /admin/queries
 * Manages customer contact messages
 */

import React from 'react';
import AdminProtectedRoute from '@/admin/components/auth/AdminProtectedRoute';
import QueriesManagement from '@/admin/components/queries/QueriesManagement';

const AdminQueriesPage = () => {
  return (
    <AdminProtectedRoute>
      <QueriesManagement />
    </AdminProtectedRoute>
  );
};

export default AdminQueriesPage;
