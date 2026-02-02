/**
 * Admin Order Mutation Hooks using TanStack Query
 * 
 * Custom hooks for admin order mutations
 * - Automatically invalidates order cache on success
 * - Centralized error handling
 * - Consistent toast notifications
 */

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateOrderStatus } from '@/admin/lib/api/adminApi';
import { ORDER_KEYS } from '@/lib/hooks/useOrder';
import toast from 'react-hot-toast';

/**
 * Hook to update order status (admin)
 * 
 * Automatically invalidates all order queries on success
 * 
 * @returns {Object} Mutation object
 * 
 * @example
 * const updateStatusMutation = useAdminUpdateOrderStatus();
 * updateStatusMutation.mutate({ orderId: 123, status: 'shipped' }, {
 *   onSuccess: () => console.log('Order updated')
 * });
 */
export const useAdminUpdateOrderStatus = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ orderId, status }) => updateOrderStatus(orderId, status),
        onSuccess: () => {
            // Invalidate all order queries to trigger refetch
            queryClient.invalidateQueries({ queryKey: ORDER_KEYS.all, exact: false });

            // Also invalidate product caches when order status changes
            // This is important for order status changes that might affect inventory
            queryClient.invalidateQueries({ queryKey: ['products'], exact: false });
            queryClient.invalidateQueries({ queryKey: ['admin-products'], exact: false });
            queryClient.invalidateQueries({ queryKey: ['approved-products'], exact: false });

            toast.success('Order status updated successfully!');
        },
        onError: (error) => {
            // Handle different error response structures
            const errorMessage = error.error || error.message || error.detail || 'Failed to update order status';
            toast.error(errorMessage);
        }
    });
};
