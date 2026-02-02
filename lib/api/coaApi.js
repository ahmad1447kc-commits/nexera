/**
 * COA (Certificate of Analysis) API
 * 
 * This file contains all API calls related to COA form submissions
 */

import apiClient from './config';

// ============================================
// SUBMIT COA REQUEST
// ============================================

/**
 * Submit a COA request form
 * 
 * @param {Object} data - COA form data
 * @param {string} data.first_name - First name
 * @param {string} data.last_name - Last name
 * @param {string} data.email - Email address
 * @param {string} data.product_name - Product name
 * @param {string} data.batch_no - Batch/Lot number
 * @param {string} data.expiration_date - Expiration date
 * @returns {Promise} API response
 * 
 * @example
 * submitCOARequest({
 *   first_name: "John",
 *   last_name: "Doe",
 *   email: "john@example.com",
 *   product_name: "Vitamin D3",
 *   batch_no: "BATCH-2024-001",
 *   expiration_date: "2026-12-31"
 * })
 */
export const submitCOARequest = async (data) => {
    const response = await apiClient.post('/api/coa-form/', data);
    return response.data;
};

// ============================================
// GET COA REQUESTS (Admin)
// ============================================

/**
 * Fetch all COA requests with pagination and search
 * 
 * @param {Object} params - Query parameters
 * @param {number} params.page - Page number
 * @param {number} params.pageSize - Items per page
 * @param {string} params.search - Search query
 * @returns {Promise} API response with COA requests data
 * 
 * @example
 * getCOARequests({ page: 1, pageSize: 10, search: 'john@example.com' })
 */
export const getCOARequests = async ({
    page = 1,
    pageSize = 10,
    search = ''
} = {}) => {
    const params = {
        page,
        page_size: pageSize,
    };

    // Add search parameter if provided
    if (search && search.trim()) {
        params.search = search.trim();
    }

    const response = await apiClient.get('/api/coa-form/', { params });
    return response.data;
};

// ============================================
// SEND COA EMAIL WITH PDF
// ============================================

/**
 * Send COA email with PDF attachment
 * 
 * @param {FormData} formData - Form data containing email, name, and pdf_file
 * @returns {Promise} API response
 * 
 * @example
 * const formData = new FormData();
 * formData.append('email', 'user@example.com');
 * formData.append('name', 'John Doe');
 * formData.append('pdf_file', pdfFile);
 * sendCOAEmail(formData)
 */
export const sendCOAEmail = async (formData) => {
    const token = localStorage.getItem('admin_token') || localStorage.getItem('auth_token');

    const response = await apiClient.post('/apis/send-coa-email/', formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
            'Authorization': token
        }
    });
    return response.data;
};
