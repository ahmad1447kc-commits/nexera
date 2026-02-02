/**
 * Dashboard Reports Hook
 * Custom hook for fetching dashboard reports data
 */

import { useQuery } from '@tanstack/react-query';
import { getDashboardReports } from '../api/dashboardApi';

/**
 * Hook to fetch dashboard reports data
 * @param {Object} params
 * @param {string} params.type - Type of report (distributors, service_providers, total_orders, total_sales)
 * @param {string} params.filter - Time filter (this_week, last_week, etc.)
 * @returns {Object} Query object with data, loading, and error states
 */
export const useDashboardReports = ({ type = 'distributors', filter = 'this_week' } = {}) => {
  return useQuery({
    queryKey: ['dashboard-reports', type, filter],
    queryFn: () => getDashboardReports({ type, filter }),
    staleTime: 2 * 60 * 1000, // Cache for 2 minutes
    cacheTime: 5 * 60 * 1000, // Keep in cache for 5 minutes
    refetchOnWindowFocus: true,
    retry: 2,
  });
};
