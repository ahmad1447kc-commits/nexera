/**
 * Independent Service Provider API
 *
 * Specifically for Service Providers who are not linked to a Sales Agent.
 * Used primarily in the Admin Panel for direct management.
 */

import apiClient from './config';

/**
 * Fetch all independent service providers with pagination, search, and filters
 */
export const getIndependentServiceProviders = async ({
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

    if (search && search.trim()) {
        params.search = search.trim();
    }

    if (approvalStatus && approvalStatus !== 'all') {
        params.approval_status = approvalStatus;
    }

    if (status && status !== 'all') {
        params.status = status;
    }

    // Use admin_token preferentially
    const token = localStorage.getItem('admin_token') || localStorage.getItem('auth_token');

    const response = await apiClient.get('/apis/service-provider/', {
        params,
        headers: {
            'Authorization': token
        }
    });
    return response.data;
};

/**
 * Approve or disapprove an independent service provider
 * Shared endpoint /apis/approve-user/ handles the boolean approved flag
 */
export const approveIndependentServiceProvider = async (userId, approved) => {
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

/**
 * Update independent service provider details
 */
export const updateIndependentServiceProvider = async (userId, data) => {
    const token = localStorage.getItem('admin_token') || localStorage.getItem('auth_token');

    const response = await apiClient.put('/apis/service-provider/', {
        user_id: userId,
        ...data
    }, {
        headers: {
            'Authorization': token
        }
    });
    return response.data;
};

/**
 * Delete an independent service provider
 */
export const deleteIndependentServiceProvider = async (userId) => {
    const token = localStorage.getItem('admin_token') || localStorage.getItem('auth_token');

    const response = await apiClient.delete('/apis/service-provider/', {
        data: { user_id: userId },
        headers: {
            'Authorization': token
        }
    });
    return response.data;
};
