/**
 * Independent Service Provider Hooks
 *
 * Custom hooks for managing independent SP operations using TanStack Query
 */

import { useQuery } from '@tanstack/react-query';
import { getIndependentServiceProviders } from '../api/independentServiceProviderApi';

export const useIndependentServiceProviders = (params) => {
    return useQuery({
        queryKey: ['independent-service-providers', params],
        queryFn: async () => {
            const response = await getIndependentServiceProviders(params);

            return {
                serviceProviders: response.data || [],
                pagination: {
                    totalCount: response.total_count,
                    totalPages: response.total_pages,
                    currentPage: response.current_page,
                    pageSize: response.page_size,
                    hasNext: response.has_next,
                    hasPrevious: response.has_previous,
                },
                statistics: response.statistics,
            };
        },
        staleTime: 5 * 60 * 1000,
        keepPreviousData: true,
    });
};
