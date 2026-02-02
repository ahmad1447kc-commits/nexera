/**
 * Manufacturer Orders Hooks
 *
 * React Query hooks for manufacturer order operations
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getManufacturerOrders } from '@/manufacturer/lib/api/manufacturerApi';
import { updateOrderStatus, updateOnBehalfOrderStatus } from '@/lib/api/orderApi';

// Query keys for cache management
export const MANUFACTURER_ORDER_KEYS = {
    all: ['manufacturer-orders'],
    list: (filters) => [...MANUFACTURER_ORDER_KEYS.all, 'list', filters],
};

/**
 * Hook to fetch manufacturer orders
 * @param {Object} filters - Filter parameters
 * @returns {Object} Query result with orders data
 */
export const useManufacturerOrders = (filters = {}) => {
    return useQuery({
        queryKey: MANUFACTURER_ORDER_KEYS.list(filters),
        queryFn: () => getManufacturerOrders(filters),
        staleTime: 1 * 60 * 1000, // 1 minute
    });
};

/**
 * Hook to update manufacturer order status
 * Automatically determines whether to use regular or on-behalf endpoint based on order type
 * @returns {Object} Mutation object
 */
export const useUpdateManufacturerOrderStatus = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ orderId, status, orderType, tracking_id }) => {
            // Use appropriate endpoint based on order type
            const updateFn = orderType === 'on_behalf'
                ? updateOnBehalfOrderStatus
                : updateOrderStatus;

            return await updateFn({ orderId, status, tracking_id });
        },
        onSuccess: () => {
            // Invalidate manufacturer orders cache
            queryClient.invalidateQueries({ queryKey: MANUFACTURER_ORDER_KEYS.all });
        },
        onError: (error) => {
            console.error('Order status update failed:', error);
            throw error;
        },
    });
};
