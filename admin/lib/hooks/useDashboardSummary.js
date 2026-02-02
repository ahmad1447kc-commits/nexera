/**
 * Dashboard Summary Hook
 * Custom hook for fetching dashboard summary statistics
 */

import { useQuery } from '@tanstack/react-query';
import { getDashboardSummary } from '../api/dashboardApi';

/**
 * Hook to fetch dashboard summary statistics
 * @returns {Object} Query object with data, loading, and error states
 */
export const useDashboardSummary = () => {
  return useQuery({
    queryKey: ['dashboard-summary'],
    queryFn: getDashboardSummary,
    staleTime: 2 * 60 * 1000, // Cache for 2 minutes
    cacheTime: 5 * 60 * 1000, // Keep in cache for 5 minutes
    refetchOnWindowFocus: true,
    retry: 2,
  });
};
