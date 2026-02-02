/**
 * API Configuration
 *
 * This file contains all API-related configuration including:
 * - Base URL for API endpoints
 * - Axios instance with interceptors
 * - Request/Response interceptors for auth token handling
 */

import axios from 'axios';

// ============================================
// CONSTANTS
// ============================================

/**
 * Base URL for all API requests
 * @constant {string}
 */
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

/**
 * API Endpoints
 * Centralized endpoint definitions for easy maintenance
 */
export const API_ENDPOINTS = {
  AUTH: {
    SIGNUP: '/api/signup/',
    LOGIN: '/api/login/',
    LOGOUT: '/api/logout/',
  },
  CATEGORY: {
    LIST: '/api/category/',
  },
  PRODUCT: {
    LIST: '/api/product/',
    DETAIL: '/api/product/',
    FILTERS: '/api/filter-product/',
  },
  ADMIN: {
    DASHBOARD_STATS: '/api/dashboard-stats/',
  },
  // Add more endpoints as needed
};

// ============================================
// AXIOS INSTANCE
// ============================================

/**
 * Create axios instance with default configuration
 * This instance will be used for all API calls
 */
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000, // 30 seconds
  headers: {
    'Content-Type': 'application/json',
    'ngrok-skip-browser-warning': 'true', // Skip ngrok browser warning
  },
});

// ============================================
// REQUEST INTERCEPTOR
// ============================================

/**
 * Intercept requests to add authentication token
 * This runs before every request is sent
 */
apiClient.interceptors.request.use(
  (config) => {
    // Smart token selection based on current browser path:
    // - If user is on /admin/* pages, use admin_token
    // - Otherwise, use auth_token
    const isAdminPage = typeof window !== 'undefined' && window.location.pathname.startsWith('/admin');
    
    const token = isAdminPage 
      ? localStorage.getItem('admin_token') 
      : localStorage.getItem('auth_token');

    // Debug logging to track token selection
    console.log('[API Request Debug]', {
      url: config.url,
      pathname: typeof window !== 'undefined' ? window.location.pathname : 'SSR',
      isAdminPage,
      tokenType: isAdminPage ? 'admin_token' : 'auth_token',
      hasToken: !!token,
      tokenPreview: token ? `${token.substring(0, 20)}...` : 'null'
    });

    // Only set Authorization header if token exists
    if (token) {
      config.headers.Authorization = `${token}`;
    } else {
      console.warn('[API Request] No token found for request:', config.url);
    }

    // Ensure ngrok warning skip header is always present
    config.headers['ngrok-skip-browser-warning'] = 'true';

    return config;
  },
  (error) => {
    // Handle request error
    return Promise.reject(error);
  }
);

// ============================================
// RESPONSE INTERCEPTOR
// ============================================

/**
 * Intercept responses to handle common errors
 * This runs after every response is received
 */
apiClient.interceptors.response.use(
  (response) => {
    // Return successful response data
    return response;
  },
  (error) => {
    // Handle different types of errors
    if (error.response) {
      // Server responded with error status
      const { status, data } = error.response;

      switch (status) {
        case 401:
          // Log the 401 error for debugging

          // Endpoints that are public/auth-related (don't trigger logout on 401)
          const publicEndpoints = [
            '/api/login/',
            '/api/signup/',
          ];

          // Check if this is a public endpoint (login/signup)
          const isPublicEndpoint = publicEndpoints.some(endpoint =>
            error.config?.url?.includes(endpoint)
          );

          // Don't logout for public endpoints (wrong credentials on login/signup)
          if (isPublicEndpoint) {
         
            // Error will be handled by the component via onError callback
            break;
          }

          // For protected endpoints, check if error message indicates token/session issue
          const hasTokenError =
            data?.message?.toLowerCase().includes('token') ||
            data?.detail?.toLowerCase().includes('token') ||
            data?.message?.toLowerCase().includes('authentication') ||
            data?.detail?.toLowerCase().includes('authentication') ||
            data?.message?.toLowerCase().includes('session expired') ||
            data?.detail?.toLowerCase().includes('session expired');

          // Only logout if it's a token/session error
          if (hasTokenError) {
            // Check if this was an admin request or regular request
            const isAdminRequest = 
              error.config?.url?.includes('/api/admin') ||
              error.config?.url?.includes('/api/dashboard-stats');
            
            if (isAdminRequest) {
              // Admin session expired - clear admin tokens and redirect to admin login
              localStorage.removeItem('admin_token');
              localStorage.removeItem('admin_user');
              if (typeof window !== 'undefined') {
                window.location.href = '/admin';
              }
            } else {
              // Regular user session expired - clear user tokens and redirect to login
              localStorage.removeItem('auth_token');
              localStorage.removeItem('auth_user');
              if (typeof window !== 'undefined') {
                window.location.href = '/login';
              }
            }
          } else {
            // Permission denied for specific resource - user stays logged in
            console.warn('[API 401] Permission denied, but user remains logged in');
          }
          break;

        case 403:
          // Forbidden - user doesn't have permission
          console.error('Access forbidden:', data);
          break;

        case 500:
          // Server error
          console.error('Server error:', data);
          break;

        default:
          console.error('API Error:', data);
      }

      return Promise.reject(error.response.data);
    } else if (error.request) {
      // Request was made but no response received
      console.error('Network error - no response received');
      return Promise.reject({ error: 'Network error. Please check your connection.' });
    } else {
      // Something else happened
      console.error('Request error:', error.message);
      return Promise.reject({ error: error.message });
    }
  }
);

export default apiClient;
