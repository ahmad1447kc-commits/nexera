/**
 * Filters Hook using TanStack Query
 *
 * Custom hook for fetching product filter data
 * - Categories with product counts
 * - Stock status information
 * - Caches data for 5 minutes
 */

import { useQuery } from '@tanstack/react-query';
import { getFilterData } from '@/lib/api/filterApi';

/**
 * Hook to fetch filter data (categories with counts, stock info)
 *
 * @returns {Object} Query object with data, loading, and error states
 *
 * @example
 * const { data, isLoading, isError } = useFilters();
 */
export const useFilters = () => {
  return useQuery({
    queryKey: ['filters'],
    queryFn: async () => {
      const response = await getFilterData();

      return {
        totalProducts: response.total_products,
        inStock: response.in_stock,
        outOfStock: response.out_of_stock,
        totalCategories: response.total_categories,
        categories: response.categories,
      };
    },
    staleTime: 5 * 60 * 1000, // Cache for 5 minutes
    cacheTime: 10 * 60 * 1000, // Keep in cache for 10 minutes
    refetchOnWindowFocus: false,
    retry: 2,
  });
};
