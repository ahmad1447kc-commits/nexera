/**
 * Top Selling Products Hook
 * Custom hook for fetching top selling products
 */

import { useQuery } from '@tanstack/react-query';
import { getTopSellingProducts } from '../api/dashboardApi';

/**
 * Hook to fetch top selling products
 * @param {Object} params
 * @param {string} params.filter - Time filter (all, week, month, year)
 * @returns {Object} Query object with data, loading, and error states
 */
export const useTopSellingProducts = ({ filter = 'week' } = {}) => {
  return useQuery({
    queryKey: ['top-selling-products', filter],
    queryFn: () => getTopSellingProducts({ filter }),
    staleTime: 2 * 60 * 1000, // Cache for 2 minutes
    cacheTime: 5 * 60 * 1000, // Keep in cache for 5 minutes
    refetchOnWindowFocus: true,
    retry: 2,
  });
};
