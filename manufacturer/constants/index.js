/**
 * Manufacturer Constants
 */

import { ShoppingCart, User } from 'lucide-react';

export const MANUFACTURER_SIDEBAR_MENU = [
    {
        title: 'Main',
        items: [
            {
                id: 'orders',
                name: 'Orders',
                icon: <ShoppingCart size={18} />,
                href: '/manufacturer/orders',
            },
            {
                id: 'profile',
                name: 'Profile',
                icon: <User size={18} />,
                href: '/manufacturer/profile',
            },
        ],
    },
];
