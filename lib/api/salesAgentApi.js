/**
 * Sales Agent API
 *
 * This file contains all API calls related to sales agents
 */

import apiClient from './config';

// ============================================
// GET SALES AGENTS
// ============================================

/**
 * Fetch all sales agents with pagination, search, and filters
 *
 * @param {Object} params - Query parameters
 * @param {number} params.page - Page number
 * @param {number} params.pageSize - Items per page
 * @param {string} params.search - Search query (name, email, phone, city)
 * @param {string} params.approvalStatus - Filter by approval status (pending, approved, disapproved)
 * @param {string} params.status - Filter by status (pending, active, inactive)
 * @returns {Promise} API response with sales agents data
 *
 * @example
 * // Search by name
 * getSalesAgents({ search: 'Jessica', page: 1, pageSize: 10 })
 *
 * // Filter by approval status
 * getSalesAgents({ approvalStatus: 'approved', page: 1, pageSize: 10 })
 *
 * // Combined search and filters
 * getSalesAgents({ search: 'john', approvalStatus: 'approved', status: 'active', page: 1, pageSize: 10 })
 */
export const getSalesAgents = async ({
    page = 1,
    pageSize = 10,
    search = '',
    approvalStatus = '',
    status = ''
} = {}) => {
    const params = {
        page,
        page_size: pageSize,
    };

    // Add search parameter if provided
    if (search && search.trim()) {
        params.search = search.trim();
    }

    // Add approval_status filter if provided and not 'all'
    if (approvalStatus && approvalStatus !== 'all') {
        params.approval_status = approvalStatus;
    }

    // Add status filter if provided and not 'all'
    if (status && status !== 'all') {
        params.status = status;
    }

    // Get admin token from localStorage
    const token = localStorage.getItem('admin_token') || localStorage.getItem('auth_token');

    const response = await apiClient.get('/apis/sale-agent/', {
        params,
        headers: {
            'Authorization': token
        }
    });
    return response.data;
};

// ============================================
// APPROVE/DISAPPROVE SALES AGENT
// ============================================

/**
 * Approve or disapprove a sales agent
 *
 * @param {number} userId - User ID
 * @param {boolean} approved - Approval status (true for approve, false for disapprove)
 * @returns {Promise} API response
 */
export const approveSalesAgent = async (userId, approved) => {
    // Get admin token from localStorage
    const token = localStorage.getItem('admin_token') || localStorage.getItem('auth_token');

    const response = await apiClient.post('/apis/approve-user/', {
        user_id: userId,
        approved
    }, {
        headers: {
            'Authorization': token
        }
    });
    return response.data;
};

// ============================================
// UPDATE SALES AGENT
// ============================================

/**
 * Update sales agent details
 *
 * @param {number} agentId - Agent ID
 * @param {Object} data - Data to update (can include status, etc.)
 * @returns {Promise} API response
 */
export const updateSalesAgent = async (agentId, data) => {
    // Get admin token from localStorage
    const token = localStorage.getItem('admin_token') || localStorage.getItem('auth_token');

    const response = await apiClient.put('/apis/sale-agent/', {
        user_id: agentId,
        ...data
    }, {
        headers: {
            'Authorization': token
        }
    });
    return response.data;
};

// ============================================
// DELETE SALES AGENT
// ============================================

/**
 * Delete a sales agent
 *
 * @param {number} agentId - Agent ID
 * @returns {Promise} API response
 */
export const deleteSalesAgent = async (agentId) => {
    // Get admin token from localStorage
    const token = localStorage.getItem('admin_token') || localStorage.getItem('auth_token');

    const response = await apiClient.delete('/apis/sale-agent/', {
        data: { user_id: agentId },
        headers: {
            'Authorization': token
        }
    });
    return response.data;
};
