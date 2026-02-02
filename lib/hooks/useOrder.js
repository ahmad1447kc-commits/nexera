/**
 * Order Hooks
 *
 * Custom hooks for managing order operations using TanStack Query
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { createOrder, getOrder, getOrders, authorizePayment, authorizeOnBehalfPayment, updateOrderStatus, updateOnBehalfOrderStatus, getAdminOnBehalfOrders, getISPOrders } from '@/lib/api/orderApi';
import { getAdminOrders } from '@/admin/lib/api/adminApi';

// Query keys for cache management
export const ORDER_KEYS = {
    all: ['orders'],
    list: (filters) => [...ORDER_KEYS.all, 'list', filters],
    detail: (orderId) => [...ORDER_KEYS.all, 'detail', orderId],
    admin: (filters) => [...ORDER_KEYS.all, 'admin', filters],
};

/**
 * Hook to fetch all orders with optional filters
 * @param {Object} filters - Filter parameters
 * @param {number} filters.sale_agent_id - Sales agent ID
 * @param {number} filters.service_provider_id - Service provider ID
 * @param {number} filters.independent_service_provider_id - Independent service provider ID
 * @param {boolean} filters.behalf - Whether order was placed on behalf
 * @param {number} filters.page - Page number
 * @param {number} filters.page_size - Page size
 * @returns {Object} Query result with orders data, loading state, and error
 */
export const useOrders = (filters = {}) => {
    return useQuery({
        queryKey: ORDER_KEYS.list(filters),
        queryFn: () => getOrders(filters),
        staleTime: 2 * 60 * 1000, // 2 minutes
        refetchOnMount: true, // Always refetch when component mounts
        enabled: !!(filters.sale_agent_id || filters.service_provider_id || filters.independent_service_provider_id), // Only run if we have at least one ID
    });
};

/**
 * Hook to fetch ISP orders (My Orders / On Behalf)
 * @param {Object} filters - Filter parameters
 * @param {number} filters.isp_id - ISP ID
 * @param {boolean} filters.behalf - Whether order was placed on behalf
 * @param {number} filters.page - Page number
 * @param {number} filters.page_size - Page size
 * @returns {Object} Query result
 */
export const useISPOrders = (filters = {}) => {
    return useQuery({
        queryKey: [...ORDER_KEYS.all, 'isp', filters],
        queryFn: () => getISPOrders(filters),
        staleTime: 2 * 60 * 1000,
        refetchOnMount: true,
        enabled: !!filters.isp_id,
    });
};

/**
 * Hook to fetch admin orders with optional filters
 * @param {Object} filters - Filter parameters
 * @param {number} filters.page - Page number
 * @param {number} filters.pageSize - Page size
 * @param {string} filters.status - Order status filter
 * @param {string} filters.search - Search query
 * @param {string} filters.orderFilter - Order type filter
 * @returns {Object} Query result with admin orders data, loading state, and error
 */


export const useAdminOrders = (filters = {}) => {
    return useQuery({
        queryKey: ORDER_KEYS.admin(filters),
        queryFn: async () => {
            if (filters.orderFilter === 'placed_for_providers') {
                // Fetch orders placed by admin on behalf of providers
                const response = await getAdminOnBehalfOrders({
                    admin_id: filters.adminId, // Ensure adminId is passed in filters
                    page: filters.page,
                    page_size: filters.pageSize
                });

                // Return in format expected by OrderManagement (e.g. { orders: response })
                // The API response structure shown by user puts data in 'data' field directly on root response object
                // But getAdminOrders usually returns { orders: ... } or similar wrapper?
                // Looking at OrderManagement.jsx: const ordersResponse = response?.orders || {};
                // So we should wrap it to match that structure
                return { orders: response };
            } else {
                return getAdminOrders(filters);
            }
        },
        staleTime: 1 * 60 * 1000,
        refetchOnMount: true,
        keepPreviousData: true, // Smoother pagination
    });
};

/**
 * Hook to fetch a specific order by ID
 * @param {number} orderId - The ID of the order
 * @returns {Object} Query result with order details, loading state, and error
 */
export const useOrder = (orderId) => {
    return useQuery({
        queryKey: ORDER_KEYS.detail(orderId),
        queryFn: () => getOrder(orderId),
        enabled: !!orderId,
        staleTime: 2 * 60 * 1000,
    });
};

/**
 * Hook to create a new order
 * @returns {Object} Mutation object with mutate function and loading state
 */
export const useCreateOrder = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (orderData) => createOrder(orderData),
        onSuccess: (data) => {
            // Invalidate ALL order queries to ensure admin sees new orders immediately
            queryClient.invalidateQueries({ queryKey: ORDER_KEYS.all, exact: false });

            // Invalidate product caches to refresh stock quantities
            // This ensures product lists show updated quantities after order placement
            queryClient.invalidateQueries({ queryKey: ['products'], exact: false });
            queryClient.invalidateQueries({ queryKey: ['admin-products'], exact: false });
            queryClient.invalidateQueries({ queryKey: ['approved-products'], exact: false });
        },
        onError: (error) => {
            console.error('Order creation failed:', error);
        },
    });
};

/**
 * Hook to authorize payment for an order
 * @returns {Object} Mutation object with mutate function and loading state
 */
export const useAuthorizePayment = () => {
    return useMutation({
        mutationFn: (paymentData) => authorizePayment(paymentData),
        onError: (error) => {
            console.error('Payment authorization failed:', error);
        },
    });
};

/**
 * Hook to authorize payment for an on-behalf order
 * @returns {Object} Mutation object with mutate function and loading state
 */
export const useAuthorizeOnBehalfPayment = () => {
    return useMutation({
        mutationFn: (paymentData) => authorizeOnBehalfPayment(paymentData),
        onError: (error) => {
            console.error('On-behalf payment authorization failed:', error);
        },
    });
};

/**
 * Hook to update order status
 * @returns {Object} Mutation object with mutate function and loading state
 */
export const useUpdateOrderStatus = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ orderId, status }) => updateOrderStatus({ orderId, status }),
        onSuccess: () => {
            // Invalidate and refetch all order queries
            queryClient.invalidateQueries({ queryKey: ORDER_KEYS.all, exact: false });

            // Invalidate product caches when order status changes
            // This is important for order status changes that might affect inventory
            queryClient.invalidateQueries({
                predicate: (query) => {
                    return (
                        query.queryKey[0] === 'products' ||
                        query.queryKey[0] === 'approved-products'
                    );
                }
            });
        },
        onError: (error) => {
            console.error('Order status update failed:', error);
            throw error;
        },
    });
};

/**
 * Hook to update on-behalf order status
 * @returns {Object} Mutation object with mutate function and loading state
 */
export const useUpdateOnBehalfOrderStatus = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ orderId, status }) => updateOnBehalfOrderStatus({ orderId, status }),
        onSuccess: () => {
            // Invalidate and refetch all order queries
            queryClient.invalidateQueries({ queryKey: ORDER_KEYS.all, exact: false });

            // Invalidate product caches when order status changes
            // This is important for order status changes that might affect inventory
            queryClient.invalidateQueries({
                predicate: (query) => {
                    return (
                        query.queryKey[0] === 'products' ||
                        query.queryKey[0] === 'approved-products'
                    );
                }
            });
        },
        onError: (error) => {
            console.error('On-behalf order status update failed:', error);
            throw error;
        },
    });
};
