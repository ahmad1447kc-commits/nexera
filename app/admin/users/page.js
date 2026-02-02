"use client"
/**
 * Admin Users Page
 *
 * Route: /admin/users
 * Manages sales agents and service providers
 */

import React from 'react';
import AdminProtectedRoute from '@/admin/components/auth/AdminProtectedRoute';
import UserScreen from '@/admin/components/users/UserScreen';

const AdminUsersPage = () => {
  return (
    <AdminProtectedRoute>
      <UserScreen />
    </AdminProtectedRoute>
  );
};

export default AdminUsersPage;
