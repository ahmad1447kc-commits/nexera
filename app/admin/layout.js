"use client"
/**
 * Admin Layout
 *
 * Layout wrapper for all admin pages
 * Applies AdminLayout and handles protected routes
 */
//ajsdhdgs
import AdminLayout from '@/admin/components/layout/AdminLayout';

export default function AdminRootLayout({ children }) {
  return (
    <AdminLayout>
      {children}
    </AdminLayout>
  );
}
