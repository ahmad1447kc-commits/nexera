/**
 * Service Provider Hooks
 *
 * Custom hooks for managing service provider operations using TanStack Query
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
    createServiceProvider,
    getServiceProviders,
    getServiceProviderDetails,
    updateServiceProvider,
    deleteServiceProvider
} from '@/lib/api/serviceProviderApi';

// Query keys for cache management
export const SERVICE_PROVIDER_KEYS = {
    all: ['serviceProviders'],
    list: (salesAgentId) => [...SERVICE_PROVIDER_KEYS.all, 'list', salesAgentId],
    detail: (salesAgentId, providerId) => [...SERVICE_PROVIDER_KEYS.all, 'detail', salesAgentId, providerId],
};

/**
 * Hook to fetch all service providers for a sales agent
 * @param {number} salesAgentId - The ID of the sales agent
 * @returns {Object} Query result with providers data, loading state, and error
 */
export const useServiceProviders = (salesAgentId) => {
    return useQuery({
        queryKey: SERVICE_PROVIDER_KEYS.list(salesAgentId),
        queryFn: () => getServiceProviders(salesAgentId),
        enabled: !!salesAgentId, // Only run query if salesAgentId exists
        staleTime: 5 * 60 * 1000, // 5 minutes
    });
};

/**
 * Hook to fetch a specific service provider's details
 * @param {number} salesAgentId - The ID of the sales agent
 * @param {number} providerId - The ID of the provider
 * @returns {Object} Query result with provider details, loading state, and error
 */
export const useServiceProviderDetails = (salesAgentId, providerId) => {
    return useQuery({
        queryKey: SERVICE_PROVIDER_KEYS.detail(salesAgentId, providerId),
        queryFn: () => getServiceProviderDetails(salesAgentId, providerId),
        enabled: !!salesAgentId && !!providerId,
        staleTime: 5 * 60 * 1000,
    });
};

/**
 * Hook to create a new service provider
 * @returns {Object} Mutation object with mutate function and loading state
 */
export const useCreateServiceProvider = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ salesAgentId, providerData }) =>
            createServiceProvider(salesAgentId, providerData),
        onSuccess: (data, variables) => {
            // Invalidate the list query to refetch providers
            queryClient.invalidateQueries({
                queryKey: SERVICE_PROVIDER_KEYS.list(variables.salesAgentId)
            });
        },
        onError: (error) => {
            console.error('Failed to create service provider:', error);
        }
    });
};

/**
 * Hook to update a service provider
 * @returns {Object} Mutation object with mutate function and loading state
 */
export const useUpdateServiceProvider = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ salesAgentId, providerId, updates }) => {
            // Combine providerId with updates to ensure provider_id is in the payload
            const updateData = {
                provider_id: providerId,
                ...updates
            };
            return updateServiceProvider(salesAgentId, updateData);
        },
        onSuccess: (data, variables) => {
            // Invalidate both list and detail queries
            queryClient.invalidateQueries({
                queryKey: SERVICE_PROVIDER_KEYS.list(variables.salesAgentId)
            });
            queryClient.invalidateQueries({
                queryKey: SERVICE_PROVIDER_KEYS.detail(variables.salesAgentId, variables.providerId)
            });
        },
        onError: (error) => {
            console.error('Failed to update service provider:', error);
        }
    });
};

/**
 * Hook to delete a service provider
 * @returns {Object} Mutation object with mutate function and loading state
 */
export const useDeleteServiceProvider = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ salesAgentId, providerId }) =>
            deleteServiceProvider(salesAgentId, providerId),
        onSuccess: (data, variables) => {
            // Invalidate the list query to refetch providers
            queryClient.invalidateQueries({
                queryKey: SERVICE_PROVIDER_KEYS.list(variables.salesAgentId)
            });
        },
        onError: (error) => {
            console.error('Failed to delete service provider:', error);
        }
    });
};
