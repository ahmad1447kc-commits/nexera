/**
 * Products Hooks using TanStack Query
 *
 * Custom hooks for fetching and caching products
 * - Supports pagination
 * - Supports category filtering
 * - Caches data for 5 minutes
 */

import { useQuery } from '@tanstack/react-query';
import { useSelector } from 'react-redux';
import { selectUser } from '@/store/slices/authSlice';
import { selectBehalfMode, selectServiceProvider } from '@/store/slices/behalfSlice';
import { getProducts, getSingleProduct, getApprovedProducts } from '@/lib/api/productApi';
import { getISPSpecialPricing } from '@/lib/api/ispSpecialPricingApi';
import { transformProducts, transformSingleProduct, transformApprovedProducts, transformISPSpecialProducts } from '@/lib/utils/productUtils';

/**
 * Hook to fetch products with pagination and category filter
 *
 * @param {Object} params - Query parameters
 * @param {number} params.page - Page number
 * @param {number} params.pageSize - Products per page
 * @param {number|null} params.categoryId - Category ID to filter by
 * @param {string|null} params.stock - Stock filter ('in_stock' or 'out_of_stock')
 * @param {string|null} params.search - Search query
 * @param {boolean} params.ignoreBehalf - Force fetch with current user even if in behalf mode
 * @param {number|null} params.overrideId - Manually specify user ID
 * @param {string|null} params.overrideRole - Manually specify user role
 * @returns {Object} Query object with data, loading, and error states
 *
 * @example
 * const { data, isLoading, isError } = useProducts({ page: 1, pageSize: 20, categoryId: 1, stock: 'in_stock', search: 'peptide' });
 */
export const useProducts = ({
  page = 1,
  pageSize = 21,
  categoryId = null,
  stock = null,
  search = null,
  ignoreBehalf = false,
  overrideId = null,
  overrideRole = null
} = {}) => {
  const user = useSelector(selectUser);
  const isBehalfMode = useSelector(selectBehalfMode);
  const behalfProvider = useSelector(selectServiceProvider);

  // Determine effective user context for the API
  // Priority: 1. Manual Overrides (Special Pricing Modal)
  //           2. Behalf Mode (Sales Agent shopping for SP)
  //           3. Default (Logged in user)

  let effectiveId = user?.id || user?.user_id;
  let effectiveRole = user?.role;

  // If user is independent_service_provider, send 'standard_product' as role
  if (user?.independent_service_provider) {
    effectiveRole = 'independent_service_provider';
  }

  if (overrideId && overrideRole) {
    // Priority 1: Manual overrides (e.g. Special Pricing tab needs specific SP context)
    effectiveId = overrideId;
    effectiveRole = overrideRole;
  } else if (!ignoreBehalf && isBehalfMode && behalfProvider) {
    // Priority 2: Behalf mode session
    effectiveId = behalfProvider.id || behalfProvider.user_id;
    effectiveRole = behalfProvider.independent_service_provider
      ? 'independent_service_provider'
      : 'service_provider';
  }
  // Else: Logged in user context already set

  return useQuery({
    queryKey: ['products', page, pageSize, categoryId, stock, search, effectiveId, effectiveRole],
    queryFn: async () => {

      const response = await getProducts({
        page,
        pageSize,
        categoryId,
        stock,
        search,
        user_id: effectiveId,
        role: effectiveRole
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
    // staleTime: 5 * 60 * 1000, // Cache for 5 minutes
    // cacheTime: 10 * 60 * 1000, // Keep in cache for 10 minutes
    refetchOnWindowFocus: false,
    retry: 2,
    // Keep previous data while fetching new page
    keepPreviousData: true,
  });
};

/**
 * Hook to fetch approved products for a service provider
 *
 * @param {Object} params - Query parameters
 * @param {number} params.page - Page number
 * @param {number} params.pageSize - Products per page
 * @param {number|null} params.categoryId - Category filter
 * @param {string|null} params.search - Search query
 * @returns {Object} Query object
 */
export const useApprovedProducts = ({ page = 1, pageSize = 20, categoryId = null, search = null } = {}) => {
  const user = useSelector(selectUser);
  const isBehalfMode = useSelector(selectBehalfMode);
  const behalfProvider = useSelector(selectServiceProvider);

  // Use the service provider ID from behalf mode or current user
  // ISPs CAN fetch approved products now (handled by backend or same endpoint)
  const serviceProviderId = isBehalfMode
    ? (behalfProvider?.id || behalfProvider?.user_id)
    : (user?.independent_service_provider || !user?.independent_service_provider ? (user?.id || user?.user_id) : null);

  return useQuery({
    queryKey: ['approved-products', page, pageSize, categoryId, search, serviceProviderId],
    queryFn: async () => {
      if (!serviceProviderId) return { products: [], pagination: {} };

      // Determine if we should use the ISP endpoint
      // We use ISP endpoint if the user is an ISP (independent_service_provider flag is true)
      // AND we are not in behalf mode (or if we are, behalfProvider is ISP)
      // Check effective role or simply use the flag we used to determine serviceProviderId logic
      const isISP = isBehalfMode
        ? behalfProvider?.independent_service_provider
        : user?.independent_service_provider;

      if (isISP) {
        const response = await getISPSpecialPricing(serviceProviderId, page);
        const productsArray = response.data || response.results || [];

        return {
          products: transformApprovedProducts(productsArray),
          pagination: {
            totalCount: response.total_count || productsArray.length,
            totalPages: response.total_pages || 1,
            currentPage: response.current_page || page,
            pageSize: response.page_size || pageSize,
            hasNext: response.has_next,
            hasPrevious: response.has_previous,
          }
        };
      }

      // Default: Dependent Service Provider flow
      const response = await getApprovedProducts({
        serviceProviderId,
        page,
        pageSize,
        categoryId,
        search
      });

      return {
        products: transformApprovedProducts(response.data),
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
    // staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: true,
    retry: 1,
    enabled: !!serviceProviderId,
    // keepPreviousData: true,
  });
};

/**
 * Hook to fetch single product by ID
 *
 * @param {number} productId - Product ID
 * @returns {Object} Query object with data, loading, and error states
 *
 * @example
 * const { data: product, isLoading, isError } = useSingleProduct(1);
 */
export const useSingleProduct = (productId) => {
  return useQuery({
    queryKey: ['product', productId],
    queryFn: async () => {
      const response = await getSingleProduct(productId);

      // API returns single product object (not array)
      if (response.data) {
        const transformed = transformSingleProduct(response.data);
        return transformed;
      }

      return null;
    },
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
    retry: 2,
    enabled: !isNaN(productId) && productId > 0,
  });
};


