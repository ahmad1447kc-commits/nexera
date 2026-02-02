"use client"
/**
 * Admin Transaction History Page
 *
 * Transaction history page with payment transaction listing
 */
//dsds
import React from 'react';
import AdminProtectedRoute from '@/admin/components/auth/AdminProtectedRoute';
import TransactionHistory from '@/admin/components/transaction-history/TransactionHistory';

const TransactionHistoryPage = () => {
    return (
        <AdminProtectedRoute>
            <TransactionHistory />
        </AdminProtectedRoute>
    );
};

export default TransactionHistoryPage;
