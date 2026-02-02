"use client"
/**
 * Admin Layout Component
 *
 * Provides the layout wrapper for admin pages
 * Includes sidebar navigation and top header
 */

import React from 'react';
import { usePathname } from 'next/navigation';

const AdminLayout = ({ children }) => {
  const pathname = usePathname();

  // Don't show layout on admin login page
  if (pathname === '/admin') {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {children}
    </div>
  );
};

export default AdminLayout;
