/**
 * Product API
 *
 * This file contains all API calls related to products
 */

import apiClient, { API_ENDPOINTS } from './config';

// ============================================
// GET PRODUCTS
// ============================================

/**
 * Fetch products with pagination and optional category filter
 *
 * @param {number} page - Page number (default: 1)
 * @param {number} pageSize - Number of products per page (default: 20)
 * @param {number|null} categoryId - Optional category ID to filter by
 * @param {string|null} stock - Optional stock filter ('in_stock' or 'out_of_stock')
 * @param {string|null} search - Optional search query (searches in name, SKU, category name, clinical fields)
 * @param {number|null} user_id - Optional user ID for specialized pricing
 * @param {string|null} role - Optional role for specialized pricing
 * @returns {Promise} API response with products data
 */
export const getProducts = async ({ page = 1, pageSize = 20, categoryId = null, stock = null, search = null, user_id = null, role = null }) => {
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

    // Add specialized pricing context
    if (user_id) {
        params.user_id = user_id;
    }

    if (role) {
        params.role = role;
    }


    const response = await apiClient.get(API_ENDPOINTS.PRODUCT.LIST, { params });

    return response.data;
};

/**
 * Fetch single product by ID
 *
 * @param {number} productId - Product ID
 * @returns {Promise} API response with product data
 */
export const getSingleProduct = async (product_id) => {
    try {
        const response = await apiClient.get(API_ENDPOINTS.PRODUCT.DETAIL, {
            params: {
                product_id: product_id
            }
        });

        return response.data;
    } catch (error) {
        throw error;
    }
};

// ============================================
// CREATE PRODUCT
// ============================================

/**
 * Create a new product with variants and images
 *
 * @param {Object} productData - Product data including name, category, variants, and images
 * @returns {Promise} API response with created product data
 */
export const createProduct = async (productData) => {
    const formData = new FormData();

    // Add basic product info
    formData.append('name', productData.name);
    formData.append('category_id', productData.category_id);

    // Add product description if exists
    if (productData.description) {
        formData.append('description', productData.description);
    }

    // Add SKU
    if (productData.sku) {
        formData.append('sku', productData.sku);
    }

    // Add clinical information fields
    if (productData.mechanism_physiologic_application) {
        formData.append('mechanism_physiologic_application', productData.mechanism_physiologic_application);
    }

    if (productData.common_clinic_application) {
        formData.append('common_clinic_application', productData.common_clinic_application);
    }

    if (productData.clinic_overview) {
        formData.append('clinic_overview', productData.clinic_overview);
    }

    if (productData.potential_benefits) {
        formData.append('potential_benefits', productData.potential_benefits);
    }

    if (productData.why_clinic_use) {
        formData.append('why_clinic_use', productData.why_clinic_use);
    }

    // Add product details (variants) as JSON string
    formData.append('product_detail', JSON.stringify(productData.product_detail));

    // Add images (max 3)
    if (productData.images && productData.images.length > 0) {
        productData.images.forEach((image, index) => {
            if (index < 3) { // Max 3 images
                formData.append('images', image);
            }
        });
    }

    const response = await apiClient.post(API_ENDPOINTS.PRODUCT.LIST, formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });

    return response.data;
};

// ============================================
// UPDATE PRODUCT
// ============================================

/**
 * Update an existing product
 *
 * @param {number} productId - Product ID to update
 * @param {Object} productData - Updated product data
 * @returns {Promise} API response with updated product data
 */
export const updateProduct = async (productId, productData) => {
    const formData = new FormData();

    // Add product ID in body
    formData.append('product_id', productId);

    // Add basic product info
    formData.append('name', productData.name);
    formData.append('category_id', productData.category_id);

    // Add product description if exists
    if (productData.description) {
        formData.append('description', productData.description);
    }

    // Add SKU
    if (productData.sku) {
        formData.append('sku', productData.sku);
    }

    // Add clinical information fields
    if (productData.mechanism_physiologic_application) {
        formData.append('mechanism_physiologic_application', productData.mechanism_physiologic_application);
    }

    if (productData.common_clinic_application) {
        formData.append('common_clinic_application', productData.common_clinic_application);
    }

    if (productData.clinic_overview) {
        formData.append('clinic_overview', productData.clinic_overview);
    }

    if (productData.potential_benefits) {
        formData.append('potential_benefits', productData.potential_benefits);
    }

    if (productData.why_clinic_use) {
        formData.append('why_clinic_use', productData.why_clinic_use);
    }

    // Add product details (variants) as JSON string
    formData.append('product_detail', JSON.stringify(productData.product_detail));

    // Add new images if provided (max 3)
    if (productData.images && productData.images.length > 0) {
        productData.images.forEach((image, index) => {
            if (index < 3) { // Max 3 images
                formData.append('images', image);
            }
        });
    }

    const response = await apiClient.put(API_ENDPOINTS.PRODUCT.LIST, formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });

    return response.data;
};

// ============================================
// DELETE PRODUCT
// ============================================

/**
 * Delete a product by ID
 *
 * @param {number} productId - Product ID to delete
 * @returns {Promise} API response
 */
export const deleteProduct = async (productId) => {
    const response = await apiClient.delete(API_ENDPOINTS.PRODUCT.LIST, {
        data: {
            product_id: productId
        }
    });
    return response.data;
};

/**
 * Fetch approved products for a service provider
 *
 * @param {number} serviceProviderId - Service provider ID
 * @param {number} page - Page number
 * @param {number} pageSize - Page size
 * @param {number|null} categoryId - Category ID filter
 * @param {string|null} search - Search query
 * @returns {Promise} API response
 */
export const getApprovedProducts = async ({ serviceProviderId, page = 1, pageSize = 20, categoryId = null, search = null }) => {
    const params = {
        service_provider_id: serviceProviderId,
        page,
        page_size: pageSize
    };

    if (categoryId) params.category_id = categoryId;
    if (search && search.trim()) params.search = search.trim();

    const response = await apiClient.get('/api/service-provider-approved-products/', { params });
    return response.data;
};
