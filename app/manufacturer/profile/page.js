"use client";

import React from 'react';
import ManufacturerProtectedRoute from '@/manufacturer/components/auth/ManufacturerProtectedRoute';
import ManufacturerLayout from '@/manufacturer/components/layout/ManufacturerLayout';
import ManufacturerProfile from '@/manufacturer/components/profile/ManufacturerProfile';

const ManufacturerProfilePage = () => {
    return (
        <ManufacturerProtectedRoute>
            <ManufacturerLayout>
                <ManufacturerProfile />
            </ManufacturerLayout>
        </ManufacturerProtectedRoute>
    );
};

export default ManufacturerProfilePage;
