/**
 * React Query Provider
 *
 * This component provides TanStack Query (React Query) to the application.
 * It wraps the app and enables data fetching, caching, and synchronization.
 */

"use client"
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';

/**
 * Create Query Provider Component
 *
 * We create the QueryClient inside the component to ensure
 * it's only created once per user session and doesn't persist
 * across different requests on the server.
 */
export default function QueryProvider({ children }) {
  // Create QueryClient instance with default options
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            // Data stays fresh for 5 minutes
            staleTime: 5 * 60 * 1000,

            // Keep unused data in cache for 10 minutes
            cacheTime: 10 * 60 * 1000,

            // Retry failed requests 1 time
            retry: 1,

            // Don't refetch on window focus in development
            refetchOnWindowFocus: process.env.NODE_ENV === 'production',

            // Don't refetch on mount if data is fresh
            refetchOnMount: false,
          },
          mutations: {
            // Retry failed mutations 0 times (don't retry by default)
            retry: 0,
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
}
