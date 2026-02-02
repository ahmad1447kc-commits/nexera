"use client";
/**
 * ProtectedRoute Component
 *
 * Guards routes that require authentication.
 * Handles:
 * - Unauthenticated users → redirect to /login
 * - Unapproved sales agents → block access
 * - Approved users → allow access
 *
 * Features hybrid authentication check:
 * - Checks Redux state first
 * - Falls back to localStorage if Redux not hydrated
 * - Prevents race condition logout issues
 *
 * Usage:
 * <ProtectedRoute>
 *   <YourProtectedContent />
 * </ProtectedRoute>
 */

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import {
  selectIsAuthenticated,
  selectUser,
  selectIsSalesAgent,
  selectIsAdminApproved,
  selectIsHydrated,
  selectIsServiceProvider,
  hydrateAuth,
} from "@/store/slices/authSlice";
import { getAuthToken, getAuthUser } from "@/lib/utils/auth";

// ============================================
// LOADING COMPONENT
// ============================================

const LoadingScreen = () => (
  <div className="min-h-screen w-full flex items-center justify-center bg-gray-50">
    <div className="flex flex-col items-center gap-4">
      <svg
        className="animate-spin h-12 w-12 text-[#0f3460]"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        ></circle>
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        ></path>
      </svg>
      <p className="text-gray-600 text-sm">Loading...</p>
    </div>
  </div>
);

// ============================================
// UNAPPROVED AGENT MESSAGE
// ============================================

const UnapprovedMessage = () => (
  <div className="min-h-screen w-full flex items-center justify-center bg-gray-50 px-4">
    <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
      <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-8 w-8 text-yellow-600"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
          />
        </svg>
      </div>

      <h2 className="text-2xl font-bold text-gray-900 mb-3">
        Pending Admin Approval
      </h2>

      <p className="text-gray-600 mb-6">
        Your account is currently under review by our admin team. You'll be able
        to access this page once your account is approved.
      </p>

      <div className="space-y-3">
        <a
          href="/"
          className="block w-full bg-[#0f3460] text-white py-3 px-4 rounded-lg font-medium hover:bg-[#0a2342] transition-colors"
        >
          Go to Home
        </a>

        <a
          href="/login"
          className="block w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-200 transition-colors"
        >
          Logout
        </a>
      </div>
    </div>
  </div>
);

// ============================================
// MAIN COMPONENT
// ============================================

const ProtectedRoute = ({ children }) => {
  const router = useRouter();
  const pathname = usePathname();
  const dispatch = useDispatch();

  // Redux state
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const user = useSelector(selectUser);
  const isSalesAgent = useSelector(selectIsSalesAgent);
  const isServiceProvider = useSelector(selectIsServiceProvider);
  const isAdminApproved = useSelector(selectIsAdminApproved);
  const isHydrated = useSelector(selectIsHydrated);

  // Local state for hybrid auth check
  const [hasLocalStorageAuth, setHasLocalStorageAuth] = useState(false);
  const [localStorageChecked, setLocalStorageChecked] = useState(false);

  // ============================================
  // HYBRID AUTHENTICATION CHECK
  // ============================================

  // Check localStorage immediately on mount (before Redux hydration)
  useEffect(() => {
    const token = getAuthToken();
    const localUser = getAuthUser();

    if (token && localUser) {
      setHasLocalStorageAuth(true);

      // If Redux not authenticated but localStorage is, trigger re-hydration
      if (!isAuthenticated && isHydrated) {
        dispatch(hydrateAuth());
      }
    } else {
      setHasLocalStorageAuth(false);
    }

    setLocalStorageChecked(true);
  }, [isAuthenticated, isHydrated, dispatch]);

  // ============================================
  // EFFECTS
  // ============================================

  useEffect(() => {
    // Wait for both Redux hydration AND localStorage check
    if (!isHydrated || !localStorageChecked) {
      return;
    }

    // Hybrid check: authenticated via Redux OR localStorage
    const isUserAuthenticated = isAuthenticated || hasLocalStorageAuth;

    // If not authenticated in either source, redirect to login
    if (!isUserAuthenticated) {
      router.replace("/login");
      return;
    }
    //add user
    // Get user data from Redux or localStorage
    const currentUser = user || getAuthUser();

    // Check if user is trying to access /admin routes
    if (pathname?.startsWith("/admin")) {
      // If user is logged in as non-admin role, redirect back to safe dashboard
      if (
        currentUser?.role === "sales_agent" ||
        currentUser?.role === "service_provider"
      ) {
        router.push("/account");
        return;
      }
      // Block manufacturers from admin routes, redirect to manufacturer portal
      if (currentUser?.role === "manufacturer") {
        router.push("/manufacturer");
        return;
      }
    }

    // If sales agent is not approved, show unapproved message
    // Service providers don't need approval, so only check for sales agents
    if (currentUser?.role === "sales_agent" && !currentUser?.admin_approved) {
      return;
    }
  }, [
    isAuthenticated,
    hasLocalStorageAuth,
    isSalesAgent,
    isAdminApproved,
    isHydrated,
    localStorageChecked,
    user,
    router,
    pathname,
  ]);

  // ============================================
  // RENDER
  // ============================================

  // Show loading screen while waiting for both hydration checks
  if (!isHydrated || !localStorageChecked) {
    return <LoadingScreen />;
  }

  // Hybrid check: authenticated via Redux OR localStorage
  const isUserAuthenticated = isAuthenticated || hasLocalStorageAuth;

  // If not authenticated in either source, show loading while redirecting
  if (!isUserAuthenticated) {
    return <LoadingScreen />;
  }

  // Get user data from Redux or localStorage
  const currentUser = user || getAuthUser();

  // If sales agent is not approved, show approval message
  // Service providers don't need approval check
  if (currentUser?.role === "sales_agent" && !currentUser?.admin_approved) {
    return <UnapprovedMessage />;
  }

  // User is authenticated and approved (or is service provider who doesn't need approval)
  return <>{children}</>;
};

export default ProtectedRoute;
