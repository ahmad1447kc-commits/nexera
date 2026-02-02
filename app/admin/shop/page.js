'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';
import { selectBehalfMode, selectServiceProvider } from '@/store/slices/behalfSlice';
import AdminShopProductList from '@/admin/components/shop/AdminShopProductList';

const AdminShopPage = () => {
    const router = useRouter();
    const isBehalfMode = useSelector(selectBehalfMode);
    const serviceProvider = useSelector(selectServiceProvider);

    useEffect(() => {
        if (!isBehalfMode || !serviceProvider) {
            router.push('/admin/service-providers');
        }
    }, [isBehalfMode, serviceProvider, router]);

    if (!isBehalfMode || !serviceProvider) return null;

    return (
        <div className="p-6 space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Place Order</h1>
                    <p className="text-gray-500">
                        Ordering on behalf of <span className="font-semibold text-indigo-600">{serviceProvider.first_name} {serviceProvider.last_name}</span>
                    </p>
                </div>
            </div>
            <AdminShopProductList />
        </div>
    );
};

export default AdminShopPage;
