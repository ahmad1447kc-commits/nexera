/**
 * Queries API
 *
 * This file contains all API calls related to contact us queries
 */

import apiClient from './config';

/**
 * Fetch all contact queries with pagination and filter
 *
 * @param {Object} params - Query parameters
 * @param {number} params.page - Page number
 * @param {number} params.pageSize - Items per page
 * @param {boolean} params.isReplied - Filter by replied status
 * @returns {Promise} API response
 */
export const getQueries = async ({
    page = 1,
    pageSize = 10,
    isReplied = false
} = {}) => {
    const params = {
        page,
        page_size: pageSize,
        is_replied: isReplied
    };

    const token = localStorage.getItem('admin_token') || localStorage.getItem('auth_token');

    const response = await apiClient.get('/apis/get-contact-us/', {
        params,
        headers: {
            'Authorization': token
        }
    });
    return response.data;
};

/**
 * Mark a query as replied
 *
 * @param {number} queryId - Query ID
 * @returns {Promise} API response
 */
export const markQueryAsReplied = async (queryId) => {
    const token = localStorage.getItem('admin_token') || localStorage.getItem('auth_token');

    const response = await apiClient.post(`/mark-replied/`, {
        query_id: queryId
    }, {
        headers: {
            'Authorization': token
        }
    });
    return response.data;
};

/**
 * Reply to a contact query
 *
 * @param {Object} data - Reply data (contact_id, subject, message)
 * @returns {Promise} API response
 */
export const replyToQuery = async (data) => {
    const token = localStorage.getItem('admin_token') || localStorage.getItem('auth_token');

    const response = await apiClient.post('/apis/reply-contact-us/', data, {
        headers: {
            'Authorization': token
        }
    });
    return response.data;
};


// lib/api/queriesApi.js - Add this function
export const getReplyHistory = async (contactId) => {
  try {
    const response = await apiClient.get(`/apis/reply-contact-us/?contact_id=${contactId}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};