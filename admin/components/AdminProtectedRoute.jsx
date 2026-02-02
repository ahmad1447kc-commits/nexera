"use client"

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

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
// MAIN COMPONENT
// ============================================

const AdminProtectedRoute = ({ children }) => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check if admin is authenticated
    const checkAuth = () => {
      const adminToken = localStorage.getItem('admin_token');

      if (!adminToken) {
        // Not authenticated, redirect to admin login
        router.push('/admin');
        return;
      }

      // Authenticated
      setIsAuthenticated(true);
      setIsLoading(false);
    };

    // Small delay for localStorage to be ready
    const timer = setTimeout(() => {
      checkAuth();
    }, 100);

    return () => clearTimeout(timer);
  }, [router]);

  // Show loading screen while checking auth
  if (isLoading) {
    return <LoadingScreen />;
  }

  // If not authenticated, show loading while redirecting
  if (!isAuthenticated) {
    return <LoadingScreen />;
  }

  // Admin is authenticated, show content
  return <>{children}</>;
};

export default AdminProtectedRoute;
