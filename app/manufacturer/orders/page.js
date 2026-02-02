"use client";

import React from 'react';
import ManufacturerProtectedRoute from '@/manufacturer/components/auth/ManufacturerProtectedRoute';
import ManufacturerLayout from '@/manufacturer/components/layout/ManufacturerLayout';
import ManufacturerOrders from '@/manufacturer/components/orders/ManufacturerOrders';

const ManufacturerOrdersPage = () => {
    return (
        <ManufacturerProtectedRoute>
            <ManufacturerLayout>
                <ManufacturerOrders />
            </ManufacturerLayout>
        </ManufacturerProtectedRoute>
    );
};

export default ManufacturerOrdersPage;
