/**
 * Categories Hook using TanStack Query
 *
 * Custom hook for fetching and caching categories
 * - Caches data for 5 minutes
 * - Automatic refetching on window focus
 * - Error handling
 */

import { useQuery } from '@tanstack/react-query';
import { getCategories } from '@/lib/api/categoryApi';
import { transformCategories } from '@/lib/utils/categoryUtils';

/**
 * Hook to fetch categories with caching
 *
 * @returns {Object} Query object with data, loading, and error states
 *
 * @example
 * const { data: categories, isLoading, isError, error } = useCategories();
 */
export const useCategories = () => {
  return useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      const response = await getCategories();
      // Transform API response to match expected format
      return transformCategories(response.data);
    },
    staleTime: 5 * 60 * 1000, // Cache for 5 minutes (data is fresh for 5 min)
    cacheTime: 10 * 60 * 1000, // Keep in cache for 10 minutes
    refetchOnWindowFocus: false, // Don't refetch when user returns to tab
    retry: 2, // Retry failed requests twice
  });
};
