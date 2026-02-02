"use client"
/**
 * Admin Orders Page
 *
 * Order management page with statistics and order listing
 */

import React from 'react';
import AdminProtectedRoute from '@/admin/components/auth/AdminProtectedRoute';
import OrderManagement from '@/admin/components/orders/OrderManagement';

const OrdersPage = () => {
  return (
    <AdminProtectedRoute>
      <OrderManagement />
    </AdminProtectedRoute>
  );
};

export default OrdersPage;
