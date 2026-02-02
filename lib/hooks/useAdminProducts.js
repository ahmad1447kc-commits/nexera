/**
 * Admin Products Hook using TanStack Query
 *
 * Custom hook for fetching products in the admin panel
 * - Does NOT send user_id or role parameters
 * - Fetches all products without pricing context
 * - Supports pagination, search, and filtering
 */

import { useQuery } from '@tanstack/react-query';
import apiClient, { API_ENDPOINTS } from '@/lib/api/config';
import { transformProducts } from '@/lib/utils/productUtils';

/**
 * Fetch admin products without user context
 *
 * @param {Object} params - Query parameters
 * @param {number} params.page - Page number (default: 1)
 * @param {number} params.pageSize - Products per page (default: 20)
 * @param {number|null} params.categoryId - Optional category ID to filter by
 * @param {string|null} params.stock - Optional stock filter ('in_stock' or 'out_of_stock')
 * @param {string|null} params.search - Optional search query
 * @returns {Promise} API response with products data
 */
export const getAdminProducts = async ({
    page = 1,
    pageSize = 20,
    categoryId = null,
    stock = null,
    search = null
}) => {
    const params = {
        page,
        page_size: pageSize,
    };

    // Add category filter if provided
    if (categoryId) {
        params.category_id = categoryId;
    }

    // Add stock filter if provided
    if (stock) {
        params.stock = stock;
    }

    // Add search parameter if provided
    if (search && search.trim()) {
        params.search = search.trim();
    }

    // NOTE: We do NOT send user_id or role for admin product fetching
    // Admin should see all products without specialized pricing context

    const response = await apiClient.get(API_ENDPOINTS.PRODUCT.LIST, { params });

    return response.data;
};

/**
 * Hook to fetch products for admin panel
 *
 * @param {Object} params - Query parameters
 * @param {number} params.page - Page number
 * @param {number} params.pageSize - Products per page
 * @param {number|null} params.categoryId - Category ID to filter by
 * @param {string|null} params.stock - Stock filter ('in_stock' or 'out_of_stock')
 * @param {string|null} params.search - Search query
 * @returns {Object} Query object with data, loading, and error states
 *
 * @example
 * const { data, isLoading, isError, refetch } = useAdminProducts({ 
 *   page: 1, 
 *   pageSize: 20, 
 *   categoryId: 1, 
 *   stock: 'in_stock', 
 *   search: 'peptide' 
 * });
 */
export const useAdminProducts = ({
    page = 1,
    pageSize = 20,
    categoryId = null,
    stock = null,
    search = null,
} = {}) => {
    return useQuery({
        queryKey: ['admin-products', page, pageSize, categoryId, stock, search],
        queryFn: async () => {
            const response = await getAdminProducts({
                page,
                pageSize,
                categoryId,
                stock,
                search,
            });

            // Transform API response
            const transformedProducts = transformProducts(response.data);

            return {
                products: transformedProducts,
                pagination: {
                    totalCount: response.total_count,
                    totalPages: response.total_pages,
                    currentPage: response.current_page,
                    pageSize: response.page_size,
                    hasNext: response.has_next,
                    hasPrevious: response.has_previous,
                },
            };
        },
        refetchOnWindowFocus: false,
        refetchOnMount: true, // Always refetch when component mounts
        retry: 2,
        // Keep previous data while fetching new page
        keepPreviousData: true,
    });
};
