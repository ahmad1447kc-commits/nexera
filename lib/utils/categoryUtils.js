/**
 * Category Utilities
 *
 * Helper functions for transforming and working with category data
 */

import { API_BASE_URL } from '@/lib/api/config';

/**
 * Transform API category response to match expected format
 * - Converts image path to full URL
 * - Uses id instead of slug for routing
 *
 * @param {Array} apiCategories - Categories from API response
 * @returns {Array} Transformed categories
 */
export const transformCategories = (apiCategories) => {
  if (!apiCategories || !Array.isArray(apiCategories)) {
    return [];
  }

  return apiCategories.map((category) => ({
    id: category.id,
    name: category.name,
    sku: category.sku,
    description: category.description,
    // Convert relative image path to full URL
    image: category.image.startsWith('http')
      ? category.image
      : `${API_BASE_URL}${category.image}`,
    created_at: category.created_at,
    updated_at: category.updated_at,
  }));
};

/**
 * Find category by ID
 *
 * @param {Array} categories - Array of categories
 * @param {number} categoryId - Category ID to find
 * @returns {Object|null} Category object or null if not found
 */
export const findCategoryById = (categories, categoryId) => {
  if (!categories || !Array.isArray(categories)) {
    return null;
  }
  return categories.find((cat) => cat.id === categoryId) || null;
};

/**
 * Get category name by ID
 *
 * @param {Array} categories - Array of categories
 * @param {number} categoryId - Category ID
 * @returns {string} Category name or empty string
 */
export const getCategoryName = (categories, categoryId) => {
  const category = findCategoryById(categories, categoryId);
  return category ? category.name : '';
};
