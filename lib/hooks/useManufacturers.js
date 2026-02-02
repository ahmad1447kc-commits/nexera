/**
 * Manufacturer Hooks
 *
 * Custom hooks for managing manufacturer operations using TanStack Query
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getManufacturers, createManufacturer, updateManufacturerStatus, updateManufacturer } from '@/admin/lib/api/adminApi';

// Query keys for cache management
export const MANUFACTURER_KEYS = {
    all: ['manufacturers'],
    list: (filters) => [...MANUFACTURER_KEYS.all, 'list', filters],
};

/**
 * Hook to fetch all manufacturers with optional filters
 * @param {Object} filters - Filter parameters
 * @param {number} filters.page - Page number
 * @param {number} filters.pageSize - Page size
 * @param {string} filters.search - Search query
 * @returns {Object} Query result with manufacturers data, loading state, and error
 */
export const useManufacturers = (filters = {}) => {
    return useQuery({
        queryKey: MANUFACTURER_KEYS.list(filters),
        queryFn: () => getManufacturers(filters),
        staleTime: 1 * 60 * 1000, // 1 minute
    });
};

/**
 * Hook to create a new manufacturer
 * @returns {Object} Mutation object with mutate function and loading state
 */
export const useCreateManufacturer = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data) => createManufacturer(data),
        onSuccess: () => {
            // Invalidate and refetch manufacturers list
            queryClient.invalidateQueries({ queryKey: MANUFACTURER_KEYS.all });
        },
        onError: (error) => {
            console.error('Manufacturer creation failed:', error);
        },
    });
};

/**
 * Hook to update manufacturer status
 * @returns {Object} Mutation object with mutate function and loading state
 */
export const useUpdateManufacturerStatus = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, is_active }) => updateManufacturerStatus(id, is_active),
        onSuccess: () => {
            // Invalidate and refetch manufacturers list
            queryClient.invalidateQueries({ queryKey: MANUFACTURER_KEYS.all });
        },
        onError: (error) => {
            console.error('Manufacturer status update failed:', error);
            throw error;
        },
    });
};


/**
 * Hook to update manufacturer details
 * @returns {Object} Mutation object with mutate function and loading state
 */
export const useUpdateManufacturer = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, ...data }) => updateManufacturer(id, data),
        onSuccess: () => {
            // Invalidate and refetch manufacturers list
            queryClient.invalidateQueries({ queryKey: MANUFACTURER_KEYS.all });
        },
        onError: (error) => {
            console.error('Manufacturer update failed:', error);
            throw error;
        },
    });
};
