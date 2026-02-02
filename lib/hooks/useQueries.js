/**
 * Queries Hooks
 *
 * Custom hooks for managing contact us queries using TanStack Query
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getQueries, markQueryAsReplied, replyToQuery } from '../api/queriesApi';

export const useQueries = (params) => {
    return useQuery({
        queryKey: ['queries', params],
        queryFn: async () => {
            const response = await getQueries(params);

            return {
                queries: response.data || [],
                pagination: {
                    totalCount: response.total_count,
                    totalPages: response.total_pages,
                    currentPage: response.current_page,
                    pageSize: response.page_size,
                    hasNext: response.has_next,
                    hasPrevious: response.has_previous,
                },
                counts: {
                   // Since the API returns total_count for the current filter,
                   // we'll rely on the parent component to handle tab counts if needed
                   current: response.total_count || 0
                }
            };
        },
        staleTime: 2 * 60 * 1000,
        keepPreviousData: true,
    });
};

export const useMarkReplied = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (queryId) => markQueryAsReplied(queryId),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['queries'] });
        },
    });
};

export const useReplyQuery = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (data) => replyToQuery(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['queries'] });
        },
    });
};



// lib/hooks/useQueries.js - Add this hook
export const useReplyHistory = (contactId) => {
  return useQuery({
    queryKey: ['replyHistory', contactId],
    queryFn: async () => {
      if (!contactId) return null;
      const response = await getReplyHistory(contactId);
      return response.data; // Returns { contact_details, reply_history }
    },
    enabled: !!contactId, // Only fetch when contactId is provided
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};