/**
 * Category API
 *
 * This file contains all API calls related to categories
 */

import apiClient, { API_ENDPOINTS } from './config';

// ============================================
// GET CATEGORIES
// ============================================

/**
 * Fetch all categories
 * @returns {Promise} API response with categories data
 */
export const getCategories = async () => {
    const response = await apiClient.get(API_ENDPOINTS.CATEGORY.LIST);
    return response.data;
};

// ============================================
// CREATE CATEGORY
// ============================================

/**
 * Create a new category
 *
 * @param {Object} categoryData - Category data including name and description
 * @returns {Promise} API response with created category data
 */
export const createCategory = async (categoryData) => {
    const formData = new FormData();

    // Add category info
    formData.append('name', categoryData.name);

    if (categoryData.description) {
        formData.append('description', categoryData.description);
    }

    if (categoryData.sku) {
        formData.append('sku', categoryData.sku);
    }

    // Add image if provided
    if (categoryData.image) {
        formData.append('image', categoryData.image);
    }

    const response = await apiClient.post(API_ENDPOINTS.CATEGORY.LIST, formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });

    return response.data;
};

// ============================================
// UPDATE CATEGORY
// ============================================

/**
 * Update an existing category
 *
 * @param {number} categoryId - Category ID to update
 * @param {Object} categoryData - Updated category data
 * @returns {Promise} API response with updated category data
 */
export const updateCategory = async (categoryId, categoryData) => {
    const formData = new FormData();

    // Add category ID in body
    formData.append('category_id', categoryId);

    // Add category info
    formData.append('name', categoryData.name);

    if (categoryData.description) {
        formData.append('description', categoryData.description);
    }

    if (categoryData.sku) {
        formData.append('sku', categoryData.sku);
    }

    // Add new image if provided
    if (categoryData.image) {
        formData.append('image', categoryData.image);
    }

    const response = await apiClient.put(API_ENDPOINTS.CATEGORY.LIST, formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });

    return response.data;
};

// ============================================
// DELETE CATEGORY
// ============================================

/**
 * Delete a category by ID
 *
 * @param {number} categoryId - Category ID to delete
 * @returns {Promise} API response
 */
export const deleteCategory = async (categoryId) => {
    const response = await apiClient.delete(API_ENDPOINTS.CATEGORY.LIST, {
        data: {
            category_id: categoryId
        }
    });
    return response.data;
};
