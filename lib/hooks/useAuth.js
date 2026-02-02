/**
 * Auth Hooks using TanStack Query
 *
 * This file contains custom hooks for authentication operations:
 * - useSignup: Handle sales agent registration
 * - useLogin: Handle user login for both roles
 * - useLogout: Handle user logout
 *
 * These hooks integrate TanStack Query with Redux state management
 */

import { useMutation } from '@tanstack/react-query';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import apiClient, { API_ENDPOINTS } from '@/lib/api/config';
import { logout as logoutAPI } from '@/lib/api/authApi';
import {
  setAuthLoading,
  loginSuccess,
  loginFailure,
  signupSuccess,
  signupFailure,
  logout as logoutAction,
} from '@/store/slices/authSlice';

// ============================================
// SIGNUP HOOK
// ============================================

/**
 * Hook for sales agent signup
 *
 * @returns {Object} Mutation object with mutate function and state
 *
 * @example
 * const signup = useSignup();
 *
 * signup.mutate({
 *   first_name: "Ali",
 *   last_name: "Khan",
 *   email: "ali.khan@example.com",
 *   phone: "+923001234567",
 *   street: "Street 12",
 *   state: "Punjab",
 *   city: "Lahore",
 *   country: "Pakistan",
 *   password: "Test@12345"
 * });
 */
export const useSignup = () => {
  const dispatch = useDispatch();
  const router = useRouter();

  return useMutation({
    // Mutation function that calls the API
    mutationFn: async (signupData) => {
      dispatch(setAuthLoading(true));

      const response = await apiClient.post(API_ENDPOINTS.AUTH.SIGNUP, signupData);
      return response.data;
    },

    // On success callback
    onSuccess: (data) => {
      dispatch(signupSuccess());

      // Check if account needs verification or admin approval
      if (data.data && data.data.account_verified === false) {
        // Redirect to verification success page immediately (no toast needed)
        const email = data.data.email || '';
        router.push(`/verification-success?email=${encodeURIComponent(email)}&type=signup`);
      } else {
        // Normal signup flow (if account is already verified)
        toast.success(
          data.message,
          {
            duration: 5000,
            icon: '✅',
          }
        );

        // Redirect to login page after 2 seconds
        setTimeout(() => {
          router.push('/login');
        }, 2000);
      }
    },

    // On error callback
    onError: (error) => {
      const errorMessage = error?.error || error?.message || 'Signup failed. Please try again.';

      dispatch(signupFailure(errorMessage));

      // Show error message
      toast.error(errorMessage, {
        duration: 4000,
        icon: '❌',
      });
    },
  });
};

// ============================================
// LOGIN HOOK
// ============================================

/**
 * Hook for user login (both sales agent and service provider)
 *
 * @returns {Object} Mutation object with mutate function and state
 *
 * @example
 * const login = useLogin();
 *
 * login.mutate({
 *   email: "ali.khan@example.com",
 *   password: "Test@12345"
 * });
 */
export const useLogin = () => {
  const dispatch = useDispatch();
  const router = useRouter();

  return useMutation({
    // Mutation function that calls the API
    mutationFn: async (loginData) => {
      dispatch(setAuthLoading(true));

      const response = await apiClient.post(API_ENDPOINTS.AUTH.LOGIN, loginData);
      return response.data;
    },

    // On success callback
    onSuccess: (data, variables) => {
      // Check if account is not approved yet
      if (data.error && data.error.includes('admin approval')) {
        dispatch(loginFailure(data.error));

        // Redirect to verification success page immediately (no toast needed)
        const email = variables.email || '';
        router.push(`/verification-success?email=${encodeURIComponent(email)}&type=login`);

        return;
      }

      // Successful login
      const { token, user, message } = data;

      // Block admin and manufacturer users from logging in through /login page
      if (user.role === 'admin' || user.role === 'manufacturer') {
        const portalType = user.role === 'admin' ? 'admin' : 'manufacturer';
        dispatch(loginFailure(`${user.role === 'admin' ? 'Admin' : 'Manufacturer'} users must use the admin portal`));

        toast.error(`Please login through the admin portal`, {
          duration: 5000,
        });

        return;
      }

      // Save to Redux and localStorage
      dispatch(loginSuccess({ token, user }));

      // Show success message
      toast.success(message || 'Login successful!', {
        duration: 3000,
        icon: '✅',
      });

      // Redirect based on user role
      setTimeout(() => {
        if (user.role === 'sales_agent') {
          router.push('/account');
        } else if (user.role === 'service_provider') {
          router.push('/account');
        } else {
          router.push('/');
        }
      }, 1000);
    },

    // On error callback
    onError: (error, variables) => {
      // Handle approval pending error specially
      if (error?.error && error.error.includes('admin approval')) {
        dispatch(loginFailure(error.error));

        // Redirect to verification success page immediately (no toast needed)
        const email = variables.email || '';
        router.push(`/verification-success?email=${encodeURIComponent(email)}&type=login`);

        return;
      }

      // Handle other errors
      const errorMessage =
        error?.error ||
        error?.message ||
        'Login failed. Please check your credentials.';

      dispatch(loginFailure(errorMessage));

      toast.error(errorMessage, {
        duration: 4000,
        icon: '❌',
      });
    },
  });
};

// ============================================
// LOGOUT HOOK
// ============================================

/**
 * Hook for user logout
 *
 * @returns {Function} Logout function that calls API and clears state
 *
 * @example
 * const handleLogout = useLogout();
 *
 * <button onClick={handleLogout}>Logout</button>
 */
export const useLogout = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const user = useSelector((state) => state.auth.user);

  return async () => {
    try {
      // Call logout API if user email exists
      if (user?.email) {
        await logoutAPI(user.email);
      }
    } catch (error) {
      // Continue with logout even if API fails
      console.error('Logout API error:', error);
    } finally {
      // Clear Redux state and localStorage
      dispatch(logoutAction());

      // Show success message
      toast.success('Logged out successfully!', {
        duration: 2000,
        icon: '👋',
      });

      // Redirect to home page
      router.push('/');
    }
  };
};
