/**
 * Sales Agents Hook using TanStack Query
 *
 * Custom hook for fetching and caching sales agents
 */

import { useQuery } from '@tanstack/react-query';
import { getSalesAgents } from '@/lib/api/salesAgentApi';

/**
 * Hook to fetch sales agents with pagination, search, and filters
 *
 * @param {Object} params - Query parameters
 * @param {number} params.page - Page number
 * @param {number} params.pageSize - Items per page
 * @param {string} params.search - Search query (name, email, phone, city)
 * @param {string} params.approvalStatus - Filter by approval status (pending, approved, disapproved)
 * @param {string} params.status - Filter by status (pending, active, inactive)
 * @returns {Object} Query object with data, loading, and error states
 */
export const useSalesAgents = ({
  page = 1,
  pageSize = 10,
  search = '',
  approvalStatus = '',
  status = ''
} = {}) => {
  return useQuery({
    queryKey: ['salesAgents', page, pageSize, search, approvalStatus, status],
    queryFn: async () => {
      const response = await getSalesAgents({
        page,
        pageSize,
        search,
        approvalStatus,
        status
      });

      return {
        agents: response.data || [],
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
    staleTime: 3 * 60 * 1000, // Cache for 3 minutes
    cacheTime: 10 * 60 * 1000,
    refetchOnWindowFocus: false,
    retry: 2,
    keepPreviousData: true,
  });
};
