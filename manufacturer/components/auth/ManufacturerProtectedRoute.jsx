"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

const ManufacturerProtectedRoute = ({ children }) => {
    const router = useRouter();

    useEffect(() => {
        const manufacturerToken = localStorage.getItem('manufacturer_token');
        const manufacturerUser = localStorage.getItem('manufacturer_user');

        if (!manufacturerToken || !manufacturerUser) {
            // Not authenticated, redirect to admin login
            router.push('/admin');
            return;
        }

        try {
            const user = JSON.parse(manufacturerUser);
            // Verify user is manufacturer
            if (user.role !== 'manufacturer' && !user.is_manufacturer) {
                router.push('/admin');
            }
        } catch (error) {
            console.error('Error parsing manufacturer_user:', error);
            router.push('/admin');
        }
    }, [router]);

    return <>{children}</>;
};

export default ManufacturerProtectedRoute;
