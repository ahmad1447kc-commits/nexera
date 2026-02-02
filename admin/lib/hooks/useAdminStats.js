/**
 * Admin Stats Hook
 * Custom hook for fetching dashboard statistics
 */

import { useQuery } from '@tanstack/react-query';
import { getDashboardStats } from '../api/adminApi';

/**
 * Hook to fetch admin dashboard statistics
 * @returns {Object} Query object with data, loading, and error states
 */
export const useAdminStats = () => {
  return useQuery({
    queryKey: ['admin-stats'],
    queryFn: getDashboardStats,
    staleTime: 2 * 60 * 1000, // Cache for 2 minutes
    cacheTime: 5 * 60 * 1000, // Keep in cache for 5 minutes
    refetchOnWindowFocus: true,
    retry: 2,
  });
};
