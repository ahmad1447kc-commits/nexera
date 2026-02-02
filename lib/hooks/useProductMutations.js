/**
 * Product Mutation Hooks using TanStack Query
 * 
 * Custom hooks for product mutations (create, update, delete)
 * - Automatically invalidates product cache on success
 * - Centralized error handling
 * - Consistent toast notifications
 */

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createProduct, updateProduct, deleteProduct } from '@/lib/api/productApi';
import toast from 'react-hot-toast';

/**
 * Hook to create a new product
 * 
 * Automatically invalidates all product queries on success
 * 
 * @returns {Object} Mutation object
 * 
 * @example
 * const createProductMutation = useCreateProduct();
 * createProductMutation.mutate(productData, {
 *   onSuccess: () => router.push('/admin/products')
 * });
 */
export const useCreateProduct = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (productData) => createProduct(productData),
        onSuccess: () => {
            // Invalidate all product queries to trigger refetch
            queryClient.invalidateQueries({ queryKey: ['products'], exact: false });
            queryClient.invalidateQueries({ queryKey: ['admin-products'], exact: false });
            toast.success('Product created successfully!');
        },
        onError: (error) => {
            // Handle different error response structures
            const errorMessage = error.error || error.message || error.detail || 'Failed to create product';
            toast.error(errorMessage);
        }
    });
};

/**
 * Hook to update an existing product
 * 
 * Automatically invalidates product queries on success
 * 
 * @returns {Object} Mutation object
 * 
 * @example
 * const updateProductMutation = useUpdateProduct();
 * updateProductMutation.mutate({ productId: 1, productData }, {
 *   onSuccess: () => router.push('/admin/products')
 * });
 */
export const useUpdateProduct = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ productId, productData }) => updateProduct(productId, productData),
        onSuccess: () => {
            // Invalidate all product list queries
            queryClient.invalidateQueries({ queryKey: ['products'], exact: false });
            queryClient.invalidateQueries({ queryKey: ['admin-products'], exact: false });
            // Also invalidate single product queries
            queryClient.invalidateQueries({ queryKey: ['product'], exact: false });
            toast.success('Product updated successfully!');
        },
        onError: (error) => {
            // Handle different error response structures
            const errorMessage = error.error || error.message || error.detail || 'Failed to update product';
            toast.error(errorMessage);
        }
    });
};

/**
 * Hook to delete a product
 * 
 * Automatically invalidates product queries on success
 * 
 * @returns {Object} Mutation object
 * 
 * @example
 * const deleteProductMutation = useDeleteProduct();
 * deleteProductMutation.mutate(productId, {
 *   onSuccess: () => console.log('Product deleted')
 * });
 */
export const useDeleteProduct = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (productId) => deleteProduct(productId),
        onSuccess: () => {
            // Invalidate all product queries
            queryClient.invalidateQueries({ queryKey: ['products'], exact: false });
            queryClient.invalidateQueries({ queryKey: ['admin-products'], exact: false });
            toast.success('Product deleted successfully!');
        },
        onError: (error) => {
            // Handle different error response structures
            const errorMessage = error.error || error.message || error.detail || 'Failed to delete product';
            toast.error(errorMessage);
        }
    });
};
