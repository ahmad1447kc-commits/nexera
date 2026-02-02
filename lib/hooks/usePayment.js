/**
 * Payment Hooks
 *
 * Custom hooks for managing payment operations using TanStack Query
 */

import { useQuery } from '@tanstack/react-query';
import { getTransactionDetails } from '@/lib/api/paymentApi';

// Query keys for cache management
export const PAYMENT_KEYS = {
    transactionDetails: (userId, role) => ['payment', 'transaction-details', userId, role],
};

/**
 * Hook to fetch transaction details (saved cards) for a user
 * @param {number} userId - User ID
 * @param {string} role - User role
 * @returns {Object} Query result with transaction details, loading state, and error
 */
export const useTransactionDetails = (userId, role) => {
    return useQuery({
        queryKey: PAYMENT_KEYS.transactionDetails(userId, role),
        queryFn: () => getTransactionDetails(userId, role),
        enabled: !!userId && !!role, // Only run if both userId and role are provided
        staleTime: 0, // Data is always stale - forces refetch
        gcTime: 0, // Clear cache immediately after unmount
        refetchOnMount: 'always', // Always fetch on component mount
        refetchOnWindowFocus: true, // Fetch when user switches tabs
        refetchOnReconnect: true, // Fetch when network reconnects
        retry: 3,
    });
};
